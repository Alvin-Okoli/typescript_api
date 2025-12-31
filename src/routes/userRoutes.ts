import { Router } from 'express'
import { getUser, createUser, updateUser } from '../controllers/userControllers.js'
const router = Router();

router.get('/user/:name', getUser)
router.post('/user', createUser)
router.put('/user', updateUser)

export default router;