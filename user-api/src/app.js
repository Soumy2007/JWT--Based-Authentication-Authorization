import express from 'express';
import userRoutes from './routes/user.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json()); 
app.use('/api/users', userRoutes);
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ status: 'error', message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Application running smoothly at http://localhost:${PORT}`);
});