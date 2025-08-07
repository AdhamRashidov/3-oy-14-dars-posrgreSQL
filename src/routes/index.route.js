import { Router } from "express";
import studentsRouter from './students.route.js';

const router = Router();

router
    .use('/student', studentsRouter)

export default router;