import { Router } from "express";

import {
    createStudentController,
    getAllStudentsController,
    getStudentByIdController,
    updateStudentController,
    deleteStudentController
} from "../controllers/student.controller.js";

const router = Router();

router.post("/", createStudentController);
router.get("/", getAllStudentsController);
router.get("/:id", getStudentByIdController);
router.patch("/:id", updateStudentController);
router.delete("/:id", deleteStudentController);

export default router;