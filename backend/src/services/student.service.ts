import Student from "../models/student.model.js";
import type { StudentType, UpdatedStudent } from "../types/student.types.js";

export const createStudent = async (data: StudentType): Promise<Student> => {
  const student = await Student.create(data);
  return student;
};

export const getAllStudents = async (): Promise<Student[]> => {
  const students = await Student.findAll();
  return students;
};

export const getStudentById = async (id: number): Promise<Student | null> => {
  const student = await Student.findByPk(id);
  return student;
};

export const updateStudentData = async (
  id: number,
  data: UpdatedStudent,
): Promise<Student | null> => {
  const student = await Student.findByPk(id);

  if (!student) {
    return null;
  }

  await student.update(data);

  return student;
};

export const deleteStudent = async (id: number): Promise<boolean> => {
  const student = await Student.findByPk(id);

  if (!student) {
    return false;
  }

  await student.destroy();

  return true;
};
