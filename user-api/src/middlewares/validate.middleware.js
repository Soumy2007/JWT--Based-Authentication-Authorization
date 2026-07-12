import { z } from 'zod';

// Input Validation Schema rules
export const CreateUserSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters long'),
  email: z.string().email('Invalid email format'),
  age: z.number().int().positive('Age must be a positive integer'),
});

export const UpdateUserSchema = CreateUserSchema.partial();

export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    res.status(400).json({
      status: 'fail',
      errors: error.errors.map(err => ({
        field: err.path.join('.'),
        message: err.message
      }))
    });
  }
};