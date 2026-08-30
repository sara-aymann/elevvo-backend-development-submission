export interface User {
  id: number;
  name: string;
  email: string;
}

// In-memory mock "database" — the Service layer owns all data access logic,
// so controllers never touch storage directly.
let users: User[] = [
  { id: 1, name: 'Fatma Ayman', email: 'fatma@example.com' },
  { id: 2, name: 'Ahmed Maher', email: 'ahmed@example.com' },
];
let nextId = 3;

export const userService = {
  getAll(): User[] {
    return users;
  },

  getById(id: number): User | undefined {
    return users.find((u) => u.id === id);
  },

  create(data: { name: string; email: string }): User {
    const newUser: User = { id: nextId++, name: data.name, email: data.email };
    users.push(newUser);
    return newUser;
  },

  update(id: number, data: Partial<{ name: string; email: string }>): User | undefined {
    const user = users.find((u) => u.id === id);
    if (!user) return undefined;
    if (data.name !== undefined) user.name = data.name;
    if (data.email !== undefined) user.email = data.email;
    return user;
  },

  remove(id: number): boolean {
    const initialLength = users.length;
    users = users.filter((u) => u.id !== id);
    return users.length < initialLength;
  },
};
