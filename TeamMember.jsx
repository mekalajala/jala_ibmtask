import React from "react";

function TeamMember({ logout, user, tasks = [], toggleTaskComplete }) {
  const myTasks = tasks.filter((t) => t.assigneeEmail === user?.email);

  return (
    <div className="dashboard">
      <h1>Team Member Dashboard</h1>
      <p>Access: Only your assigned work</p>

      <section className="section">
        <h4>My Tasks</h4>
        {myTasks.length ? (
          <ul className="task-list">
            {myTasks.map((task) => (
              <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <strong className="task-title">{task.title}</strong>
                <div>{task.details}</div>
                <div className="task-actions">
                  <button onClick={() => toggleTaskComplete?.(task.id)}>
                    {task.completed ? "Mark Incomplete" : "Mark Complete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p>No tasks assigned.</p>
        )}
      </section>

      <button onClick={() => logout?.()}>Logout</button>
    </div>
  );
}

export default TeamMember;

