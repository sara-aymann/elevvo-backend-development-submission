// Mapping functions that take raw `unknown` JSON (what fetch() actually gives you)
// and validate/convert it into our strict domain interfaces.
// We deliberately never use `any` here — `unknown` forces us to check shape first.

import { Post, Todo, UserProfile } from './types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

export function mapToPost(raw: unknown): Post | null {
  if (!isRecord(raw)) return null;
  const { id, title, body, userId } = raw;
  if (
    typeof id === 'number' &&
    typeof title === 'string' &&
    typeof body === 'string' &&
    typeof userId === 'number'
  ) {
    return { id, title, body, userId };
  }
  return null;
}

export function mapToTodo(raw: unknown): Todo | null {
  if (!isRecord(raw)) return null;
  const { id, title, completed, userId } = raw;
  if (
    typeof id === 'number' &&
    typeof title === 'string' &&
    typeof completed === 'boolean' &&
    typeof userId === 'number'
  ) {
    return { id, title, completed, userId };
  }
  return null;
}

export function mapToUserProfile(raw: unknown): UserProfile | null {
  if (!isRecord(raw)) return null;
  const { id, name, email } = raw;
  if (typeof id === 'number' && typeof name === 'string' && typeof email === 'string') {
    return { id, name, email };
  }
  return null;
}
