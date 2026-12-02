import Icon from "../components/Icon";
import StudentList from "../components/StudentList";

export default function Home() {
  return (
    <div className="workspace">
      <a className="skip-link" href="#main-content">Skip to main content</a>

      <aside className="sidebar">
        <a className="brand" href="#main-content">
          <span className="brand-mark"><Icon name="check" size={23} /></span>
          <span>Smart Check-In<small>Student management</small></span>
        </a>
        <nav aria-label="Workspace">
          <span className="nav-label">Workspace</span>
          <a className="nav-link" href="#main-content"><Icon name="grid" size={18} /> Overview</a>
          <a className="nav-link nav-link-accent" href="#directory"><Icon name="users" size={19} /> Student directory</a>
        </nav>
      </aside>

      <main id="main-content" tabIndex={-1}>
        <header className="topbar">
          <span>Workspace <span className="breadcrumb-divider" aria-hidden="true">/</span> <strong>Students</strong></span>
          <span className="topbar-icon"><Icon name="card" size={20} /></span>
        </header>
        <StudentList />
      </main>
    </div>
  );
}
