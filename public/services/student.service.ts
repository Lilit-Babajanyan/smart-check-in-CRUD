import type {
  Student,
  StudentType,
  UpdatedStudent,
} from "../types/student.types";

const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/students`;

export const getAllStudents = async (): Promise<Student[]> => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to retrieve students");
  }

  const students = await response.json();

  return students;
};

export const getStudentById = async (id: number): Promise<Student> => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to retrieve student");
  }

  const student = await response.json();

  return student;
};

export const createStudent = async (data: StudentType): Promise<Student> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to create student");
  }

  const student = await response.json();

  return student;
};

export const updateStudentData = async (
  id: number,
  data: UpdatedStudent,
): Promise<Student> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update student");
  }

  const student = await response.json();

  return student;
};

export const deleteStudent = async (id: number): Promise<void> => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Failed to delete student");
  }
};
