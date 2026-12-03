"use client";

import { useEffect, useState } from "react";
import type { Student, StudentType } from "../types/student.types";
import { getAllStudents, createStudent, updateStudentData, deleteStudent } from "../services/student.service";
import Icon from "./Icon";
import StudentForm from "./StudentForm";
import StudentTable from "./StudentTable";

const WEEK_IN_MS = 7 * 24 * 60 * 60 * 1000;

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [loadAttempt, setLoadAttempt] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [weekStart, setWeekStart] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    async function loadStudents() {
      try {
        const data = await getAllStudents();
        if (active) {
          setStudents(data);
          setWeekStart(Date.now() - WEEK_IN_MS);
        }
      } catch {
        if (active) setLoadError(true);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadStudents();
    return () => { active = false; };
  }, [loadAttempt]);

  const reload = () => {
    setLoading(true);
    setLoadError(false);
    setLoadAttempt((attempt) => attempt + 1);
  };

  const openForm = (student: Student | null = null) => {
    setSelectedStudent(student);
    setError(null);
    setSuccess(null);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setSelectedStudent(null);
  };

  const handleSubmit = async (data: StudentType) => {
    if (selectedStudent) {
      const updated = await updateStudentData(selectedStudent.id, data);
      setStudents((previous) => previous.map((student) => student.id === updated.id ? updated : student));
      setSuccess("Student updated successfully.");
    } else {
      const created = await createStudent(data);
      setStudents((previous) => [...previous, created]);
      setSuccess("Student added successfully.");
    }

    closeForm();
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this student?")) return;

    setError(null);
    setSuccess(null);
    setDeletingId(id);
    try {
      await deleteStudent(id);
      setStudents((previous) => previous.filter((student) => student.id !== id));
      setSuccess("Student deleted successfully.");
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete student");
    } finally {
      setDeletingId(null);
    }
  };

  const query = search.trim().toLowerCase();
  const visibleStudents = students.filter((student) => {
    const searchable = `${student.firstName} ${student.lastName} ${student.email} #${student.id}`;
    return searchable.toLowerCase().includes(query);
  });
  visibleStudents.sort((first, second) =>
    sort === "name"
      ? `${first.firstName} ${first.lastName}`.localeCompare(`${second.firstName} ${second.lastName}`)
      : Date.parse(second.createdAt) - Date.parse(first.createdAt) || second.id - first.id,
  );

  const recentCount = students.filter((student) => weekStart !== null && Date.parse(student.createdAt) >= weekStart).length;
  const ready = !loading && !loadError;

  return (
    <div className="main-content">
      <section className="hero" aria-labelledby="dashboard-title">
        <div className="hero-content">
          <h1 id="dashboard-title">Student management</h1>
          <p>Manage student records and keep your directory up to date.</p>
          <button className="button button-hero" type="button" onClick={() => openForm()} disabled={!ready || showForm || deletingId !== null}>
            <Icon name="plus" size={18} /> Add student
          </button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <span className="hero-orbit orbit-outer" />
          <span className="hero-orbit orbit-inner" />
          <span className="hero-spark spark-top">✦</span>
          <span className="hero-spark spark-bottom">✦</span>
          <span className="illustration-shadow" />
          <span className="illustration-card">
            <span className="illustration-avatar" />
            <span className="illustration-lines"><i /><i /><i /></span>
          </span>
          <span className="illustration-check"><Icon name="check" size={25} /></span>
        </div>
      </section>

      <div className="metrics">
        <div className="metric">
          <span className="metric-icon"><Icon name="users" size={22} /></span>
          <div><span className="metric-label">Total students</span><strong>{ready ? students.length : "—"}</strong></div>
        </div>
        <div className="metric">
          <span className="metric-icon metric-icon-mint"><Icon name="calendar" size={22} /></span>
          <div><span className="metric-label">Added in the last 7 days</span><strong>{ready ? recentCount : "—"}</strong></div>
        </div>
      </div>

      <section id="directory" className="directory" aria-labelledby="directory-title" tabIndex={-1}>
        <div className="directory-heading">
          <div><h2 id="directory-title">Student directory</h2><p>Find, edit, or remove student records.</p></div>
        </div>

        <div className="directory-toolbar">
          <label className="search-field">
            <Icon name="search" size={19} />
            <span className="visually-hidden">Search students</span>
            <input type="search" placeholder="Search by name, email, or ID" value={search} onChange={(event) => setSearch(event.target.value)} disabled={!ready} />
          </label>
          <label className="sort-field">
            <span className="visually-hidden">Sort students</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} disabled={!ready}>
              <option value="recent">Newest first</option>
              <option value="name">Name A–Z</option>
            </select>
            <Icon name="chevron" size={17} />
          </label>
        </div>

        {error && <p className="notice notice-error directory-notice" role="alert">{error}</p>}
        {success && <p className="notice notice-success directory-notice" role="status">{success}</p>}

        {loading && <p className="empty-state" role="status">Loading students…</p>}
        {loadError && (
          <div className="empty-state">
            <span className="empty-icon"><Icon name="users" size={25} /></span>
            <h3 role="alert">Couldn’t load student records</h3>
            <p>Check that the student API is running, then try again.</p>
            <button className="button button-secondary" type="button" onClick={reload}>Try again</button>
          </div>
        )}
        {ready && visibleStudents.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon"><Icon name={query ? "search" : "users"} size={25} /></span>
            <h3>{query ? "No matching students" : "No students yet"}</h3>
            <p>{query ? "Try a different name, email, or student ID." : "Add your first student to start building the directory."}</p>
            {query ? (
              <button className="button button-secondary" type="button" onClick={() => setSearch("")}>Clear search</button>
            ) : (
              <button className="button button-primary" type="button" onClick={() => openForm()} disabled={deletingId !== null}>
                <Icon name="plus" size={18} /> Add student
              </button>
            )}
          </div>
        )}
        {ready && visibleStudents.length > 0 && (
          <div className="table-scroll" role="region" aria-label="Student records" tabIndex={0}>
            <StudentTable students={visibleStudents} onEdit={openForm} onDelete={handleDelete} deletingId={deletingId} />
          </div>
        )}
        {ready && <div className="directory-footer" aria-live="polite">Showing {visibleStudents.length} of {students.length} {students.length === 1 ? "student" : "students"}</div>}
      </section>

      {showForm && <StudentForm student={selectedStudent} onSubmit={handleSubmit} onCancel={closeForm} />}
    </div>
  );
}
