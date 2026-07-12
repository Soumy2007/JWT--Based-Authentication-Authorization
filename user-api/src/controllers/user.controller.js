import userService from '../services/user.service.js';

export const getUsers = async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.status(200).json({ status: 'success', data: users });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) {
      return res.status(404).json({ status: 'fail', message: 'User not found' });
    }
    res.status(200).json({ status: 'success', data: user });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    const newUser = await userService.createUser({ name, email });
    res.status(201).json({ status: 'success', data: newUser });
  } catch (error) {
    // Catch unique constraint errors (e.g., duplicate emails)
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ status: 'fail', message: 'Email already exists' });
    }
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    if (!updatedUser) {
      return res.status(404).json({ status: 'fail', message: 'User not found' });
    }
    res.status(200).json({ status: 'success', data: updatedUser });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const isDeleted = await userService.deleteUser(req.params.id);
    if (!isDeleted) {
      return res.status(404).json({ status: 'fail', message: 'User not found' });
    }
    res.status(204).send(); // 204 No Content for successful deletions
  } catch (error) {
    next(error);
  }
};