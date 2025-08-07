import pg from '../db/index.js';
import { AppError } from '../error/AppError.js';
import { successRes } from '../utils/successRes.js';

class StudentsController {
    async createStudent(req, res, next) {
        try {
            const { full_name, age, email } = req.body;
            const result = await pg.query(
                'insert into students(full_name, age, email) values($1, $2, $3) returning *',
                [full_name, age, email]
            );
            const data = result.rows[0];
            return successRes(res, data, 201);
        } catch (error) {
            next(error);
        }
    }

    async getAllStudents(req, res, next) {
        try {
            const result = await pg.query(
                `SELECT students.*,
                    courses.title AS course_title,
                    enrollments.enrollment_date
             FROM students
             LEFT JOIN enrollments ON students.id = enrollments.student_id
             LEFT JOIN courses ON enrollments.course_id = courses.id
             ORDER BY students.id`
            );
            const data = result.rows;
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    }

    async getStudentById(req, res, next) {
        try {
            const id = req.params?.id;
            if (!id) {
                throw new AppError('Id parametr is required', 400);
            }
            const result = await pg.query(
                `SELECT students.*,
                    courses.title AS course_title,
                    courses.description AS course_description,
                    enrollments.enrollment_date
             FROM students
             LEFT JOIN enrollments ON students.id = enrollments.student_id
             LEFT JOIN courses ON enrollments.course_id = courses.id
             WHERE students.id = $1
             ORDER BY enrollments.enrollment_date`,
                [id]
            );
            if (result.rows.length === 0) {
                throw new AppError('Student not found', 404);
            }
            const data = result.rows;
            return successRes(res, data);
        } catch (error) {
            next(error);
        }
    }
}

export default new StudentsController();
