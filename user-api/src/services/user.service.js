import { User } from '../models/user.js';

class UserService {
  // Fetch all users from the database
  async getAllUsers() {
    return await User.findAll();
  }

  // Find a specific user by their ID
  async getUserById(id) {
    return await User.findByPk(id);
  }

  // Insert a new user record
  async createUser(userData) {
    return await User.create(userData);
  }

  // Update an existing user profile
  async updateUser(id, updateData) {
    const user = await User.findByPk(id);
    if (!user) return null;
    return await user.update(updateData);
  }

  // Delete a user from the database
  async deleteUser(id) {
    const user = await User.findByPk(id);
    if (!user) return false;
    await user.destroy();
    return true;
  }
}

export default new UserService();