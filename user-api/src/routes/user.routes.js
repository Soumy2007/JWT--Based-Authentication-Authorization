import { Router } from 'express';
import * as userController from '../controllers/user.controller.js';
import { validate, CreateUserSchema, UpdateUserSchema } from '../middlewares/validate.middleware.js';

const router = Router();

router.post('/', validate(CreateUserSchema), userController.createUser);
router.get('/', userController.getAllUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', validate(UpdateUserSchema), userController.updateUser);
router.delete('/:id', userController.deleteUser);

export default router;