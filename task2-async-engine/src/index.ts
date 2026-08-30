// Task 2: Fault-Tolerant Async Data Engine
//
// Queries several public API endpoints SIMULTANEOUSLY using Promise.allSettled,
// so that if one endpoint fails, the others still complete — no single failure
// halts the whole engine. Raw responses are mapped into strict typed interfaces.

import { Post, Todo, UserProfile, FetchResult } from './types';
import { mapToPost, mapToTodo, mapToUserProfile } from './mappers';

// Bonus: set before heavy async work, logged for comparison.
process.env.UV_THREADPOOL_SIZE = process.env.UV_THREADPOOL_SIZE ?? '8';

interface Endpoint<T> {
  name: string;
  url: string;
  mapper: (raw: unknown) => T | null;
}

const endpoints: [Endpoint<Post>, Endpoint<Todo>, Endpoint<UserProfile>] = [
  {
    name: 'posts',
    url: 'https://jsonplaceholder.typicode.com/posts?_limit=5',
    mapper: mapToPost,
  },
  {
    name: 'todos',
    url: 'https://jsonplaceholder.typicode.com/todos?_limit=5',
    mapper: mapToTodo,
  },
  {
    name: 'users',
    url: 'https://jsonplaceholder.typicode.com/users?_limit=5',
    mapper: mapToUserProfile,
  },
];

async function fetchAndMap<T>(endpoint: Endpoint<T>): Promise<FetchResult<T>> {
  try {
    const response = await fetch(endpoint.url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }
    const raw: unknown = await response.json();
    if (!Array.isArray(raw)) {
      throw new Error('Expected an array response');
    }
    const mapped = raw
      .map((item) => endpoint.mapper(item))
      .filter((item): item is T => item !== null);

    return { source: endpoint.name, ok: true, data: mapped, error: null };
  } catch (err) {
    // Error isolation: log and return a failure result instead of throwing,
    // so Promise.allSettled never even needs to see a rejection surface here.
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error(`[${endpoint.name}] fetch failed: ${message}`);
    return { source: endpoint.name, ok: false, data: null, error: message };
  }
}

async function runEngine(): Promise<void> {
  console.log(`UV_THREADPOOL_SIZE = ${process.env.UV_THREADPOOL_SIZE}`);
  const start = performance.now();

  const [postsEndpoint, todosEndpoint, usersEndpoint] = endpoints;

  // Called individually (rather than via a mixed-type array) so each retains
  // its own strict generic type instead of collapsing into a union.
  const settled = await Promise.allSettled([
    fetchAndMap(postsEndpoint),
    fetchAndMap(todosEndpoint),
    fetchAndMap(usersEndpoint),
  ]);

  const results: FetchResult<Post | Todo | UserProfile>[] = settled.map((outcome, i) => {
    if (outcome.status === 'fulfilled') {
      return outcome.value;
    }
    // fetchAndMap already catches its own errors, so this branch is a safety net
    // for anything truly unexpected (e.g. a thrown error before the try block).
    return {
      source: endpoints[i].name,
      ok: false,
      data: null,
      error: String(outcome.reason),
    };
  });

  const elapsedMs = (performance.now() - start).toFixed(2);

  console.log('\n--- Async Data Engine Results ---');
  for (const result of results) {
    console.log(
      `${result.source}: ${result.ok ? `OK (${result.data?.length ?? 0} items)` : `FAILED (${result.error})`}`
    );
  }
  console.log(`Total execution time: ${elapsedMs}ms`);
}

runEngine();
