"""Run bounded OS examples on Linux, using only synthetic files and owned children.

From the repository root in a Linux environment with Python 3, cc and strace:
  python3 docs/content/checks/os-linux-check.py
The scratch directory is retained under /var/tmp for inspection. No host settings,
application data, cgroup limits, real-time priorities or kernel modules are changed.
"""
import errno
import fcntl
import json
import mmap
import os
from pathlib import Path
import platform
import re
import resource
import select
import socket
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[3]
CHECKS = Path(__file__).resolve().parent
passed = 0


def check(label, actual, expected):
    global passed
    assert actual == expected, f'{label}: expected {expected!r}, got {actual!r}'
    passed += 1
    print(f'PASS [Linux] {label}: {actual!r}', flush=True)


def run(command, **options):
    return subprocess.run(command, text=True, capture_output=True, timeout=20, **options)


def compile_and_check(scratch):
    global passed
    binary = scratch / 'thread-check'
    compiled = run(['cc', '-std=c11', '-O2', '-Wall', '-Wextra', '-Werror', '-pthread',
                    str(CHECKS / 'os-linux-check.c'), '-o', str(binary)])
    check('POSIX/C11 example compiles cleanly', (compiled.returncode, compiled.stderr), (0, ''))
    trace = scratch / 'syscalls.txt'
    actual = run(['strace', '-f', '-e', 'trace=futex,clone,clone3,gettid', '-o', str(trace), str(binary)])
    check('compiled thread example exits successfully', actual.returncode, 0)
    print(actual.stdout, end='')
    count = re.search(r'C_SUMMARY (\d+)', actual.stdout)
    assert count, 'Missing C check summary'
    passed += int(count[1])
    check('real futex syscall appears in trace', 'futex(' in trace.read_text(), True)
    # Execute the exact fenced C lesson, then its expected exec-failure branch.
    lesson = (ROOT / 'server/src/modules/notes/content/os/os-processes.md').read_text()
    snippets = re.findall(r'```c\n(.*?)\n```', lesson, re.S)
    check('complete process example found', len(snippets), 1)
    for name, code, expected_exit in [('fork-exec', snippets[0], 0),
                                       ('exec-error', snippets[0].replace('"wc"', '"/no-such-prepstack-program"'), 127)]:
        source = scratch / (name + '.c')
        source.write_text(code)
        executable = scratch / name
        compiled = run(['cc', '-std=c11', '-O2', '-Wall', '-Wextra', '-Werror', str(source), '-o', str(executable)])
        check(name + ' compiles', (compiled.returncode, compiled.stderr), (0, ''))
        outcome = run([str(executable)], input='one\ntwo\n')
        check(name + ' status', outcome.returncode, expected_exit)
        if not expected_exit:
            check('wc receives both input lines', outcome.stdout.strip(), '2')


def process_examples():
    reader, writer = os.pipe()
    private = bytearray(b'parent')
    child = os.fork()
    if child == 0:
        os.close(reader)
        private[0] = ord('C')
        os.write(writer, private)
        os.close(writer)
        os._exit(7)
    os.close(writer)
    try:
        check('child private write is visible in its own result', os.read(reader, 32), b'Carent')
        check('parent private data remains unchanged', bytes(private), b'parent')
        # WNOWAIT observes an exited child without reaping it; no blind sleep is needed.
        status = os.waitid(os.P_PID, child, os.WEXITED | os.WNOWAIT)
        check('child is waitable', status.si_pid, child)
        state = Path(f'/proc/{child}/stat').read_text().split(') ', 1)[1].split()[0]
        check('unreaped terminated child is a zombie', state, 'Z')
        collected, code = os.waitpid(child, 0)
        check('waitpid returns the child PID', collected, child)
        check('wait status is decoded separately', (os.WIFEXITED(code), os.WEXITSTATUS(code)), (True, 7))
        check('reaped child entry disappears', Path(f'/proc/{child}').exists(), False)
    finally:
        os.close(reader)
        try:
            os.waitpid(child, 0)
        except ChildProcessError:
            pass
    command = 'import os,sys; print(os.getpid(),flush=True); os.execv(sys.executable,[sys.executable,"-c","import os;print(os.getpid())"])'
    result = run([sys.executable, '-c', command])
    identifiers = result.stdout.splitlines()
    check('exec replaces the image without changing PID', (result.returncode, len(identifiers), len(set(identifiers))), (0, 2, 1))


def pipe_examples():
    reader, writer = os.pipe2(os.O_NONBLOCK)
    duplicate = os.dup(writer)
    try:
        capacity = fcntl.fcntl(writer, fcntl.F_GETPIPE_SZ)
        print(f'OBSERVED pipe capacity={capacity}; PIPE_BUF={os.fpathconf(writer, "PC_PIPE_BUF")}', flush=True)
        check('capacity is queried, not assumed', capacity > 0, True)
        os.write(writer, b'abc')
        check('read can return fewer bytes than requested', os.read(reader, 10), b'abc')
        os.close(writer)
        writer = None
        try:
            os.read(reader, 1)
        except BlockingIOError as error:
            check('duplicate writer prevents EOF on empty nonblocking pipe', error.errno, errno.EAGAIN)
        else:
            raise AssertionError('Expected EAGAIN while another writer remains')
        os.close(duplicate)
        duplicate = None
        check('last writer closed produces EOF', os.read(reader, 1), b'')
    finally:
        for descriptor in [reader, writer, duplicate]:
            if descriptor is not None:
                os.close(descriptor)

    reader, writer = os.pipe2(os.O_NONBLOCK)
    try:
        capacity = fcntl.fcntl(writer, fcntl.F_GETPIPE_SZ)
        accepted = os.write(writer, b'x' * (capacity * 2))
        check('large nonblocking write can be partial', 0 < accepted < capacity * 2, True)
        try:
            os.write(writer, b'z')
        except BlockingIOError as error:
            check('full nonblocking pipe reports EAGAIN', error.errno, errno.EAGAIN)
        else:
            raise AssertionError('Expected a full pipe')
    finally:
        os.close(reader)
        os.close(writer)


def readiness_examples():
    for edge in [False, True]:
        reader, writer = os.pipe2(os.O_NONBLOCK)
        try:
            with select.epoll() as events:
                events.register(reader, select.EPOLLIN | (select.EPOLLET if edge else 0))
                os.write(writer, b'abc')
                check(f'epoll initial readiness, edge={edge}', bool(events.poll(0.5)), True)
                check('consume only one byte', os.read(reader, 1), b'a')
                check(f'undrained readiness, edge={edge}', bool(events.poll(0)), not edge)
                check('remaining bytes still exist', os.read(reader, 10), b'bc')
                try:
                    os.read(reader, 1)
                except BlockingIOError as error:
                    check('drained pipe reports EAGAIN', error.errno, errno.EAGAIN)
                else:
                    raise AssertionError('Expected a drained pipe')
                os.write(writer, b'new')
                check('new input is reported', bool(events.poll(0.5)), True)
        finally:
            os.close(reader)
            os.close(writer)
    left, right = socket.socketpair()
    with left, right:
        left.sendall(b'local')
        check('UNIX socket pair needs no IP/port', right.recv(16), b'local')


def file_and_memory_examples(scratch):
    source = scratch / 'source'
    source.write_bytes(b'abcdef')
    hard, soft = scratch / 'hard', scratch / 'soft'
    os.link(source, hard)
    os.symlink(source, soft)
    descriptor = os.open(source, os.O_RDWR)
    duplicate = os.dup(descriptor)
    try:
        check('hard link shares inode', source.stat().st_ino, hard.stat().st_ino)
        check('first descriptor advances offset', os.read(descriptor, 2), b'ab')
        check('dup shares that offset', os.read(duplicate, 2), b'cd')
        source.unlink()
        check('symlink to removed name dangles', (soft.is_symlink(), soft.exists()), (True, False))
        hard.unlink()
        check('unlinked open file remains readable', os.read(descriptor, 2), b'ef')
        check('unlinked open file has zero hard links', os.fstat(descriptor).st_nlink, 0)
        os.fsync(descriptor)
    finally:
        os.close(descriptor)
        os.close(duplicate)
    data = scratch / 'mapping'
    data.write_bytes(b'original')
    with data.open('r+b') as stream:
        with mmap.mmap(stream.fileno(), 0, access=mmap.ACCESS_COPY) as private:
            private[0] = ord('P')
        check('MAP_PRIVATE write leaves backing file unchanged', data.read_bytes(), b'original')
        with mmap.mmap(stream.fileno(), 0, access=mmap.ACCESS_WRITE) as shared:
            shared[0] = ord('S')
            shared.flush()
        os.fsync(stream.fileno())
    directory = os.open(scratch, os.O_RDONLY | os.O_DIRECTORY)
    try:
        os.fsync(directory)
    finally:
        os.close(directory)
    check('shared mapping is visible through file read', data.read_bytes(), b'Sriginal')
    before = resource.getrusage(resource.RUSAGE_SELF).ru_minflt
    page_size = os.sysconf('SC_PAGESIZE')
    with mmap.mmap(-1, page_size * 16, flags=mmap.MAP_PRIVATE | mmap.MAP_ANONYMOUS) as memory:
        for offset in range(0, len(memory), page_size):
            memory[offset] = 1
    after = resource.getrusage(resource.RUSAGE_SELF).ru_minflt
    check('first anonymous writes can cause minor faults', after > before, True)
    print(f'OBSERVED page size={page_size}; minor-fault delta={after - before}; not a fixed fault-count or performance guarantee')


def permission_and_diagnostic_examples(scratch):
    previous_mask = os.umask(0o077)
    protected = scratch / 'private'
    try:
        descriptor = os.open(protected, os.O_CREAT | os.O_WRONLY, 0o666)
        os.close(descriptor)
    finally:
        os.umask(previous_mask)
    check('umask removes group/other permissions', protected.stat().st_mode & 0o777, 0o600)
    if os.geteuid() != 0:
        raise RuntimeError('This isolated fixture uses root only to launch a test child as UID/GID 65534')
    os.chmod(scratch, 0o755)
    denied = run([sys.executable, '-c', 'import sys;open(sys.argv[1]).read()', str(protected)], user=65534, group=65534, extra_groups=[])
    check('unprivileged child cannot read mode-600 file', 'PermissionError' in denied.stderr, True)
    limited = run([sys.executable, '-c', '''import errno,json,os,resource
resource.setrlimit(resource.RLIMIT_NOFILE,(32,32))
files=[]
try:
    while True: files.append(os.open('/dev/null',os.O_RDONLY))
except OSError as error:
    print(json.dumps({'errno':error.errno,'opened':len(files)}))
finally:
    for fd in files: os.close(fd)
'''])
    check('descriptor exhaustion is EMFILE, not disk-full', json.loads(limited.stdout)['errno'], errno.EMFILE)
    status = Path('/proc/self/status').read_text()
    check('owned process status exposes virtual/resident fields', 'VmSize:' in status and 'VmRSS:' in status, True)
    check('owned descriptor directory is readable', bool(list(Path('/proc/self/fd').iterdir())), True)
    original = socket.gethostname()
    isolated = run(['unshare', '--uts', '/bin/sh', '-c', 'hostname prepstack-os-check; hostname'])
    check('child UTS namespace can change its hostname', (isolated.returncode, isolated.stdout.strip()), (0, 'prepstack-os-check'))
    check('parent hostname remains unchanged', socket.gethostname(), original)
    print('OBSERVED cgroup membership (read-only): ' + Path('/proc/self/cgroup').read_text().strip())


def main():
    if sys.platform != 'linux':
        raise RuntimeError('Run on Linux; Windows is not a substitute for these API checks')
    print(f'Runtime: Linux {platform.release()}; Python {platform.python_version()}; {platform.libc_ver()}')
    scratch = Path(tempfile.mkdtemp(prefix='prepstack-os-', dir='/var/tmp'))
    print('Synthetic scratch: ' + str(scratch))
    compile_and_check(scratch)
    process_examples()
    pipe_examples()
    readiness_examples()
    file_and_memory_examples(scratch)
    permission_and_diagnostic_examples(scratch)
    print('SUMMARY ' + json.dumps({'checks': passed, 'passed': passed, 'limits': 'No storage power-loss, OOM kill, native-hardware benchmark, full container security certification or real-time latency test. Finite executions do not prove concurrency correctness.'}))


if __name__ == '__main__':
    main()
