"""Execute the exact Python queue lesson and bounded synchronization scenarios.

No Linux configuration or application service is changed. Persistence and memory
diagnosis are source-reviewed exercises, not a power-loss or OS benchmark claim.
"""
from contextlib import redirect_stdout
import io
from pathlib import Path
import platform
import re
from threading import Condition, Event, Lock, Thread

ROOT = Path(__file__).resolve().parents[3]
passed = 0
reported = set()


def check(label, actual, expected):
    global passed
    assert actual == expected, f"{label}: {actual!r} != {expected!r}"
    passed += 1
    if label not in reported:
        print(f"PASS {label}", flush=True)
        reported.add(label)


def join(thread):
    thread.join(timeout=3)
    check("owned worker terminates", thread.is_alive(), False)


class ObservedCondition(Condition):
    """Test-only observation: keep real lock/wait behavior, expose wait entry."""
    def __init__(self):
        super().__init__()
        self.waiting = Event()
        self.again = Event()
        self.calls = 0

    def wait(self, timeout=None):
        self.calls += 1
        (self.waiting if self.calls == 1 else self.again).set()
        return super().wait(timeout)


def queue_scenarios(Queue):
    for capacity in range(1, 5):
        for worker_count in range(1, 5):
            for size in [0, 1, 2, 7, 17]:
                queue, results, failures = Queue(capacity), [], []
                output_lock = Lock()

                def consume():
                    try:
                        while (item := queue.get()) is not None:
                            with output_lock:
                                results.append(item)
                    except Exception as failure:
                        failures.append(failure)

                workers = [Thread(target=consume, daemon=True) for _ in range(worker_count)]
                for worker in workers:
                    worker.start()
                for value in range(size):
                    queue.put(value)
                    with queue.changed:
                        check("capacity invariant", len(queue.items) <= capacity, True)
                queue.close()
                queue.close()
                for worker in workers:
                    join(worker)
                check("no worker errors", failures, [])
                check(f"no loss/duplicate cap={capacity} workers={worker_count} tasks={size}", sorted(results), list(range(size)))
    print("SCENARIOS: 80 capacity/worker/workload combinations")


def boundary_scenarios(Queue):
    for invalid in [0, -1, True, 1.5]:
        try:
            Queue(invalid)
        except ValueError:
            check("invalid capacity rejected", True, True)
        else:
            raise AssertionError("Invalid capacity accepted")
    queue = Queue(1)
    try:
        queue.put(None)
    except ValueError:
        check("end marker cannot be submitted", True, True)
    else:
        raise AssertionError("None accepted")

    # A real consumer re-enters wait after notification without a changed predicate.
    queue.changed = ObservedCondition()
    received = []
    worker = Thread(target=lambda: received.append(queue.get()), daemon=True)
    worker.start()
    check("consumer reaches wait", queue.changed.waiting.wait(3), True)
    with queue.changed:
        queue.changed.notify_all()
    check("consumer checks predicate again", queue.changed.again.wait(3), True)
    queue.put("work")
    join(worker)
    check("false wake does not invent an item", received, ["work"])

    # A producer already blocked on a full queue must reject after closure.
    queue = Queue(1)
    queue.changed = ObservedCondition()
    queue.put("first")
    rejected = []

    def blocked_put():
        try:
            queue.put("second")
        except RuntimeError:
            rejected.append(True)

    worker = Thread(target=blocked_put, daemon=True)
    worker.start()
    check("producer reaches wait", queue.changed.waiting.wait(3), True)
    queue.close()
    join(worker)
    check("blocked producer rejected after close", rejected, [True])
    check("already queued item drains", queue.get(), "first")
    check("closed empty queue ends", queue.get(), None)


def main():
    print("Runtime:", platform.python_version(), platform.platform())
    lesson = (ROOT / "server/src/modules/notes/content/os/os-synchronization.md").read_text(encoding="utf-8")
    blocks = [code for code in re.findall(r"```python\n(.*?)```", lesson, re.S) if "class WorkQueue:" in code]
    assert len(blocks) == 1
    scope = {"__name__": "lesson"}
    exec(compile(blocks[0], "exact-queue-lesson.py", "exec"), scope)
    output = io.StringIO()
    with redirect_stdout(output):
        scope["run_example"]()
    check("exact published output", output.getvalue().strip(), "processed: [0, 1, 2, 3, 4, 5]")
    queue_scenarios(scope["WorkQueue"])
    boundary_scenarios(scope["WorkQueue"])
    print(f"PASS: {passed} assertions; finite library-level checks, no fairness/performance/kernel or power-loss proof.")


if __name__ == "__main__":
    main()
