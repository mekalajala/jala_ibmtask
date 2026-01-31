import React, { useState } from "react";

function TeamLead({ logout, user, teams = [], tasks = [], addTask, deleteTask }) {
  const myTeam = teams.find((t) => t.leadEmail === user?.email);
  const teamTasks = myTeam ? tasks.filter((t) => t.teamId === myTeam.id) : [];

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [assignee, setAssignee] = useState(myTeam?.members?.[0] || user?.email || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !myTeam || !assignee) return;
    addTask({ title, details, teamId: myTeam.id, assigneeEmail: assignee });
    setTitle("");
    setDetails("");
  };

  return (
    <div className="dashboard">
      <h1>Team Lead Dashboard</h1>
      <p>Access: Team members & team tasks only</p>

      {myTeam ? (
        <>
          <section className="section">
            <h3>{myTeam.name}</h3>
            <div>Members: {myTeam.members.join(", ")}</div>
          </section>

          <section className="section">
            <h4>Create Team Task</h4>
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
                <label>Assignee</label>
                <select value={assignee} onChange={(e) => setAssignee(e.target.value)} required>
                  {[user.email, ...(myTeam.members || [])].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <button type="submit">Add Task</button>
            </form>
          </section>

          <section className="section">
            <h4>Team Tasks</h4>
            <ul className="task-list">
              {teamTasks.map((task) => (
                <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                  <strong className="task-title">{task.title}</strong> {task.completed ? "(done)" : ""}
                  <div>Assigned to {task.assigneeEmail}</div>
                  <div>{task.details}</div>
                  <div className="task-actions">
                    <button onClick={() => deleteTask(task.id)}>Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : (
        <p>No team assigned.</p>
      )}

      <button onClick={() => logout?.()}>Logout</button>
    </div>
  );
}

export default TeamLead;
