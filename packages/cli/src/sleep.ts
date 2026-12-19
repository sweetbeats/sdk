// The real wait: resolves `true` after the time, or `false` as soon as the
// signal is raised, with the timer cleared so an interrupted run does not wait
// out the rest of it.
export const sleep = (milliseconds: number, signal: AbortSignal): Promise<boolean> =>
  new Promise((resolve) => {
    if (signal.aborted) {
      resolve(false);
      return;
    }
    const finish = (ran: boolean) => () => {
      clearTimeout(timer);
      signal.removeEventListener('abort', interrupted);
      resolve(ran);
    };
    const timer = setTimeout(() => finish(true)(), milliseconds);
    const interrupted = finish(false);
    signal.addEventListener('abort', interrupted, { once: true });
  });
