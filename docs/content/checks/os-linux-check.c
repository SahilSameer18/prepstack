/* Small, bounded Linux/POSIX demonstrations. Built and run by os-linux-check.py.
 * No intentionally racy C or out-of-bounds code is executed. */
#define _GNU_SOURCE
#include <assert.h>
#include <errno.h>
#include <linux/futex.h>
#include <pthread.h>
#include <semaphore.h>
#include <stdatomic.h>
#include <stdio.h>
#include <sys/syscall.h>
#include <unistd.h>

static atomic_int counter;
static pthread_mutex_t mutex = PTHREAD_MUTEX_INITIALIZER;
static pthread_cond_t changed = PTHREAD_COND_INITIALIZER;
static int ready;
static int payload;
static int checks;

static void check(const char *name, int condition) {
    if (!condition) {
        fprintf(stderr, "FAIL %s\n", name);
        _exit(1);
    }
    printf("PASS [C] %s\n", name);
    checks++;
}

struct thread_result {
    pid_t process;
    long task;
    int thread_error;
};

static void *increment(void *argument) {
    struct thread_result *result = argument;
    result->process = getpid();
    result->task = syscall(SYS_gettid);
    errno = EDOM;
    result->thread_error = errno;
    for (int i = 0; i < 1000; i++) {
        atomic_fetch_add_explicit(&counter, 1, memory_order_relaxed);
    }
    return NULL;
}

static void *write_stack_object(void *argument) {
    int *object = argument;
    *object = 42; /* Parent reads only after join: sharing, without a data race. */
    return NULL;
}

static void *consume(void *argument) {
    int *received = argument;
    assert(pthread_mutex_lock(&mutex) == 0);
    while (!ready) {
        assert(pthread_cond_wait(&changed, &mutex) == 0);
    }
    *received = payload;
    assert(pthread_mutex_unlock(&mutex) == 0);
    return NULL;
}

int main(void) {
    pthread_t workers[2];
    struct thread_result results[2] = {0};
    errno = ERANGE;
    for (int i = 0; i < 2; i++) {
        assert(pthread_create(&workers[i], NULL, increment, &results[i]) == 0);
    }
    for (int i = 0; i < 2; i++) {
        assert(pthread_join(workers[i], NULL) == 0);
    }
    check("atomic counter preserves both workers' increments", atomic_load(&counter) == 2000);
    check("threads report the same getpid", results[0].process == getpid() && results[1].process == getpid());
    check("kernel task IDs differ", results[0].task != results[1].task);
    check("errno is per-thread", errno == ERANGE && results[0].thread_error == EDOM && results[1].thread_error == EDOM);

    int local = 0;
    pthread_t child;
    assert(pthread_create(&child, NULL, write_stack_object, &local) == 0);
    assert(pthread_join(child, NULL) == 0);
    check("another thread can access a live stack object by pointer", local == 42);

    int received = 0;
    assert(pthread_create(&child, NULL, consume, &received) == 0);
    assert(pthread_mutex_lock(&mutex) == 0);
    payload = 73;
    ready = 1;
    assert(pthread_cond_signal(&changed) == 0);
    assert(pthread_mutex_unlock(&mutex) == 0);
    assert(pthread_join(child, NULL) == 0);
    check("condition predicate publishes the protected payload", received == 73);

    sem_t semaphore;
    assert(sem_init(&semaphore, 0, 0) == 0);
    errno = 0;
    check("empty semaphore trywait reports EAGAIN", sem_trywait(&semaphore) == -1 && errno == EAGAIN);
    assert(sem_post(&semaphore) == 0);
    assert(sem_wait(&semaphore) == 0);
    int value;
    assert(sem_getvalue(&semaphore, &value) == 0);
    check("post then wait consumes one permit", value == 0);
    assert(sem_post(&semaphore) == 0);
    assert(sem_post(&semaphore) == 0);
    assert(sem_getvalue(&semaphore, &value) == 0);
    check("counting API does not enforce a binary cap", value == 2);
    assert(sem_destroy(&semaphore) == 0);

    pthread_mutexattr_t attributes;
    int protocol;
    assert(pthread_mutexattr_init(&attributes) == 0);
    assert(pthread_mutexattr_setprotocol(&attributes, PTHREAD_PRIO_INHERIT) == 0);
    assert(pthread_mutexattr_getprotocol(&attributes, &protocol) == 0);
    check("PI is an explicit mutex protocol", protocol == PTHREAD_PRIO_INHERIT);
    assert(pthread_mutexattr_destroy(&attributes) == 0);

    /* An unmatched expected value must not sleep. This is not a custom lock. */
    int futex_word = 0;
    errno = 0;
    long waited = syscall(SYS_futex, &futex_word, FUTEX_WAIT_PRIVATE, 1, NULL, NULL, 0);
    check("futex checks the expected value before sleeping", waited == -1 && errno == EAGAIN);
    check("futex wake with no waiters returns zero", syscall(SYS_futex, &futex_word, FUTEX_WAKE_PRIVATE, 1, NULL, NULL, 0) == 0);

    assert(pthread_cond_destroy(&changed) == 0);
    assert(pthread_mutex_destroy(&mutex) == 0);
    printf("C_SUMMARY %d\n", checks);
    return 0;
}
