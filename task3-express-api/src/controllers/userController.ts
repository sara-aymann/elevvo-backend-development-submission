import { Request, Response } from 'express';
import { userService } from '../services/userService';

// Controller layer: parses the request, calls the service, shapes the response.
// No business logic or storage access lives here.

export function getAllUsers(req: Request, res: Response): void {
  res.status(200).json({ users: userService.getAll() });
}

export function getUserById(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const user = userService.getById(id);

  if (!user) {
    res.status(404).json({ error: 'Not Found', message: `User ${id} does not exist` });
    return;
  }
  res.status(200).json({ user });
}

export function createUser(req: Request, res: Response): void {
  const { name, email } = req.body as { name?: string; email?: string };

  if (!name || !email) {
    res.status(400).json({ error: 'Bad Request', message: 'name and email are required' });
    return;
  }

  const user = userService.create({ name, email });
  res.status(201).json({ user });
}

export function updateUser(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const { name, email } = req.body as { name?: string; email?: string };

  const updated = userService.update(id, { name, email });
  if (!updated) {
    res.status(404).json({ error: 'Not Found', message: `User ${id} does not exist` });
    return;
  }
  res.status(200).json({ user: updated });
}

export function deleteUser(req: Request, res: Response): void {
  const id = Number(req.params.id);
  const removed = userService.remove(id);

  if (!removed) {
    res.status(404).json({ error: 'Not Found', message: `User ${id} does not exist` });
    return;
  }
  res.status(204).send();
}
