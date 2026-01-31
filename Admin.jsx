import React, { useState } from "react";

function Admin({ logout, users = [], teams = [], tasks = [], addTask, deleteTask }) {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [teamId, setTeamId] = useState(teams[0]?.id || "");
  const [assignee, setAssignee] = useState(users[0]?.email || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !teamId || !assignee) return;
    addTask({ title, details, teamId: Number(teamId), assigneeEmail: assignee });
    setTitle("");
    setDetails("");
  };

  return (
    <div className="dashboard">
      <h1>Admin Dashboard</h1>
      <p>Access: All users, all teams, all work details</p>

      <section className="section">
        <h3>Users</h3>
        <ul className="user-list">
          {users.map((u) => (
            <li key={u.email} className="user-item">{u.name} — {u.email} ({u.role})</li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h3>Teams</h3>
        <ul className="team-list">
          {teams.map((t) => (
            <li key={t.id} className="team-item">
              <strong>{t.name}</strong> — Lead: {t.leadEmail}
              <div>Members: {t.members.join(", ")}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section">
        <h3>Create Task</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Details</label>
            <textarea placeholder="Details" value={details} onChange={(e) => setDetails(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Team</label>
            <select value={teamId} onChange={(e) => setTeamId(e.target.value)} required>
              {teams.map((t) => (
                <option key={t.id} value={t.id}>{t.name}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Assignee</label>
            <select value={assignee} onChange={(e) => setAssignee(e.target.value)} required>
              {users.map((u) => (
                <option key={u.email} value={u.email}>{u.name} ({u.role})</option>
              ))}
            </select>
          </div>
          <button type="submit">Add Task</button>
        </form>

        <h3>Tasks</h3>
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              <strong className="task-title">{task.title}</strong> {task.completed ? "(done)" : ""}
              <div>Team: {task.teamId} — assigned to {task.assigneeEmail}</div>
              <div>{task.details}</div>
              <div className="task-actions">
                <button onClick={() => deleteTask(task.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <button onClick={() => logout?.()}>Logout</button>
    </div>
  );
}

export default Admin;
