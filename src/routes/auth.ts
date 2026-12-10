import { Router } from 'express';
import { AuthController } from '../controllers/auth';
import { authenticateJWT } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { loginZSchema, registerZSchema } from '../model/user';

const router = Router();
const controller = new AuthController();

router.post('/register', validate(registerZSchema), controller.register);
router.post('/login', validate(loginZSchema), controller.login);
// refresh and logout use the httpOnly cookie, not a bearer token, so no authenticateJWT here
router.post('/refresh', controller.refresh);
router.post('/logout', controller.logout);
router.get('/me', authenticateJWT, controller.me);

export default router;
