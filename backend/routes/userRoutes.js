import express from 'express'
import { registerUser, loginUser, getUserPofile } from '../controllers/userController.js'
import protect from '../middleware/authMiddleware.js';
import authorize from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserPofile);
router.delete(
   "/:id",
   protect,
   authorize("admin"),
   // deleteUser
);

export default router;