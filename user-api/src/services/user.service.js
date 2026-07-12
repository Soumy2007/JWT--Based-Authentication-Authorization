import { v4 as uuidv4 } from 'uuid';

class UserService {
  users = new Map(); // The requested In-Memory HashMap

  create(input) {
    const newUser = { id: uuidv4(), ...input };
    this.users.set(newUser.id, newUser);
    return newUser;
  }

  findAll() {
    return Array.from(this.users.values());
  }

  findById(id) {
    return this.users.get(id) || null;
  }

  update(id, input) {
    const user = this.users.get(id);
    if (!user) return null;

    const updatedUser = { ...user, ...input };
    this.users.set(id, updatedUser);
    return updatedUser;
  }

  delete(id) {
    return this.users.delete(id);
  }
}

export const userService = new UserService();