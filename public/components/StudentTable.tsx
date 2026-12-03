"use client";

import type { Student } from "../types/student.types";
import Icon from "./Icon";

type StudentTableProps = {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: number) => Promise<void>;
  deletingId: number | null;
};

export default function StudentTable({ students, onEdit, onDelete, deletingId }: StudentTableProps) {
  return (
    <table className="student-table">
      <thead>
        <tr>
          <th scope="col">Student</th>
          <th scope="col">Email</th>
          <th scope="col">ID</th>
          <th scope="col">Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => {
          const name = `${student.firstName} ${student.lastName}`;

          return (
            <tr key={student.id}>
              <th scope="row">
                <span className="student-name">
                  <span className="avatar" data-tone={student.id % 4} aria-hidden="true">
                    {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                  </span>
                  <span>{name}</span>
                </span>
              </th>
              <td className="email-cell">{student.email}</td>
              <td><span className="student-id">#{student.id}</span></td>
              <td>
                <div className="row-actions">
                  <button className="icon-button" type="button" onClick={() => onEdit(student)} disabled={deletingId !== null} aria-label={`Edit ${name}`} title="Edit student">
                    <Icon name="edit" size={17} />
                  </button>
                  <button className="icon-button danger" type="button" onClick={() => onDelete(student.id)} disabled={deletingId !== null} aria-label={deletingId === student.id ? `Deleting ${name}` : `Delete ${name}`} title="Delete student">
                    <Icon name="trash" size={17} />
                  </button>
                </div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
