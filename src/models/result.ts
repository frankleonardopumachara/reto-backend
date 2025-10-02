export type Result<T, E> = { isOk: true; value: T } | { isOk: false; error: E };
