// Strict TypeScript domain interfaces.
// These describe the SHAPE we want our data in, regardless of what
// the raw, untyped external API responses actually look like.

export interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
}

// A generic wrapper so callers can tell success apart from failure
// without throwing — keeps the error isolated to the item that failed.
export interface FetchResult<T> {
  source: string;
  ok: boolean;
  data: T[] | null;
  error: string | null;
}
