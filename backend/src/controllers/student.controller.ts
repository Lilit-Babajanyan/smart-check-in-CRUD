import type { Request, Response } from "express";
import {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudentData,
  deleteStudent,
} from "../services/student.service.js";

export const createStudentController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const student = await createStudent(req.body);

    res.status(201).json(student);
  } catch (error) {
    res.status(500).json({
      message: "Failed to create student",
    });
  }
};

export const getAllStudentsController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const students = await getAllStudents();

    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve students",
    });
  }
};

export const getStudentByIdController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const student = await getStudentById(id);

    if (!student) {
      res.status(404).json({
        message: "Student not found",
      });
      return;
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({
      message: "Failed to retrieve student",
    });
  }
};

export const updateStudentController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const student = await updateStudentData(id, req.body);

    if (!student) {
      res.status(404).json({
        message: "Student not found",
      });
      return;
    }

    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({
      message: "Failed to update student",
    });
  }
};

export const deleteStudentController = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const id = Number(req.params.id);
    const deleted = await deleteStudent(id);

    if (!deleted) {
      res.status(404).json({
        message: "Student not found",
      });
      return;
    }

    res.status(200).json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete student",
    });
  }
};
