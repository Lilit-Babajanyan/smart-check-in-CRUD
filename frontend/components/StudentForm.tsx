"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Student, StudentType } from "../types/student.types";
import Icon from "./Icon";

type StudentFormProps = {
  student: Student | null;
  onSubmit: (data: StudentType) => Promise<void>;
  onCancel: () => void;
};

export default function StudentForm({ student, onSubmit, onCancel }: StudentFormProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const data = {
      firstName: String(fields.get("firstName")).trim(),
      lastName: String(fields.get("lastName")).trim(),
      email: String(fields.get("email")).trim(),
    };

    if (!data.firstName || !data.lastName) {
      setError("Enter a first and last name.");
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      await onSubmit(data);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to save student");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="student-dialog"
      aria-labelledby="form-title"
      onCancel={(event) => {
        event.preventDefault();
        if (!isSubmitting) onCancel();
      }}
    >
      <div className="dialog-header">
        <div>
          <span className="metric-icon"><Icon name="card" size={22} /></span>
          <h2 id="form-title">{student ? "Edit student" : "Add a student"}</h2>
        </div>
        <button className="icon-button" type="button" aria-label="Close form" onClick={onCancel} disabled={isSubmitting}>
          <Icon name="close" />
        </button>
      </div>

      <form className="student-form" onSubmit={handleSubmit}>
        <div className="name-fields">
          <label>First name<input name="firstName" defaultValue={student?.firstName} autoComplete="off" required /></label>
          <label>Last name<input name="lastName" defaultValue={student?.lastName} autoComplete="off" required /></label>
        </div>
        <label>Email address<input name="email" type="email" defaultValue={student?.email} autoComplete="off" required /></label>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <div className="form-actions">
          <button className="button button-secondary" type="button" onClick={onCancel} disabled={isSubmitting}>Cancel</button>
          <button className="button button-primary" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving…" : student ? "Save changes" : "Add student"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
