export type Student = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  createdAt: string;
  updatedAt: string;
};

export type StudentType = {
  firstName: string;
  lastName: string;
  email: string;
};

export type UpdatedStudent = {
  firstName?: string;
  lastName?: string;
  email?: string;
};
