import { Router } from "express";
import controller from '../controller/students.controller.js';

const router = Router();

router
    .post('/', controller.createStudent)
    .get('/', controller.getAllStudents)
    .get('/:id', controller.getStudentById)

export default router;