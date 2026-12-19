// Runs `work` over every item with at most `limit` in flight, and answers in
// the order of `items`. One item's rejection is its own result and does not
// stop the others: the caller decides what a failure means.
export const mapBounded = async <Item, Result>(
  items: readonly Item[],
  limit: number,
  work: (item: Item, index: number) => Promise<Result>,
): Promise<ReadonlyArray<PromiseSettledResult<Result>>> => {
  // One iterator shared by every lane: each item is taken by exactly one.
  const queue = items.entries();
  const settled: Array<readonly [number, PromiseSettledResult<Result>]> = [];
  const lane = async (): Promise<void> => {
    for (const [index, item] of queue) {
      const result = await work(item, index).then(
        (value): PromiseSettledResult<Result> => ({ status: 'fulfilled', value }),
        (reason: unknown): PromiseSettledResult<Result> => ({ status: 'rejected', reason }),
      );
      settled.push([index, result]);
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, lane));
  return settled.sort(([a], [b]) => a - b).map(([, result]) => result);
};
