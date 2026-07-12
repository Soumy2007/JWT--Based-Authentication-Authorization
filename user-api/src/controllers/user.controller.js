import { userService } from '../services/user.service.js';

   export const createUser = (req, res) => {
  const user = userService.create(req.body);
  res.status(201).json({ status: 'success', data: user });
};

  export const getAllUsers = (req, res) => {
  const users = userService.findAll();
  res.status(200).json({ status: 'success', data: users });
};

  export const getUserById = (req, res) => {
  const user = userService.findById(req.params.id);
  if (!user) return res.status(404).json({ status: 'fail', message: 'User not found' });
  res.status(200).json({ status: 'success', data: user });
};

    export const updateUser = (req, res) => {
  const updatedUser = userService.update(req.params.id, req.body);
  if (!updatedUser) return res.status(404).json({ status: 'fail', message: 'User not found' });
  res.status(200).json({ status: 'success', data: updatedUser });
};

  export const deleteUser = (req, res) => {
  const deleted = userService.delete(req.params.id);
  if (!deleted) return res.status(404).json({ status: 'fail', message: 'User not found' });
  res.status(204).send(); 
};