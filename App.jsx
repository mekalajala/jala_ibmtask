import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Admin from "./components/Admin";
import TeamLead from "./components/TeamLead";
import TeamMember from "./components/TeamMember";

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const raw = localStorage.getItem("pm_currentUser");
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  // Mocked data for demo/testing (kept as defaults)
  const defaultUsers = [
    { email: "admin@gmail.com", name: "Admin User", role: "admin", password: "admin123" },
    { email: "lead@gmail.com", name: "Team Lead", role: "teamlead", password: "lead123" },
    { email: "member@gmail.com", name: "Team Member", role: "teammember", password: "member123" },
  ];

  const defaultTeams = [
    {
      id: 1,
      name: "Alpha Team",
      leadEmail: "lead@gmail.com",
      members: ["member@gmail.com"],
    },
  ];

  const defaultTasks = [
    {
      id: 1,
      title: "Design database schema",
      teamId: 1,
      assigneeEmail: "member@gmail.com",
      details: "Create ER diagram and initial migrations",
      completed: false,
    },
    {
      id: 2,
      title: "Prepare sprint plan",
      teamId: 1,
      assigneeEmail: "lead@gmail.com",
      details: "Outline tasks for next sprint",
      completed: false,
    },
  ];

  const [users] = useState(() => {
    try {
      const raw = localStorage.getItem("pm_users");
      return raw ? JSON.parse(raw) : defaultUsers;
    } catch {
      return defaultUsers;
    }
  });

  const [teams] = useState(() => {
    try {
      const raw = localStorage.getItem("pm_teams");
      return raw ? JSON.parse(raw) : defaultTeams;
    } catch {
      return defaultTeams;
    }
  });

  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("pm_tasks");
      return raw ? JSON.parse(raw) : defaultTasks;
    } catch {
      return defaultTasks;
    }
  });

  // persist currentUser
  useEffect(() => {
    try {
      if (currentUser) localStorage.setItem("pm_currentUser", JSON.stringify(currentUser));
      else localStorage.removeItem("pm_currentUser");
    } catch {
      // ignore
    }
  }, [currentUser]);

  // persist collections
  useEffect(() => {
    localStorage.setItem("pm_users", JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem("pm_teams", JSON.stringify(teams));
  }, [teams]);

  useEffect(() => {
    localStorage.setItem("pm_tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleLogout = () => setCurrentUser(null);

  // Task handlers
  const addTask = (task) => {
    const newTask = { ...task, id: Date.now(), completed: false };
    setTasks((t) => [...t, newTask]);
  };

  const deleteTask = (taskId) => {
    setTasks((t) => t.filter((x) => x.id !== taskId));
  };

  const toggleTaskComplete = (taskId) => {
    setTasks((t) => t.map((x) => (x.id === taskId ? { ...x, completed: !x.completed } : x)));
  };

  return (
    <div className="app-container">
      {!currentUser && (
        <Login users={users} setCurrentUser={setCurrentUser} />
      )}

      {currentUser?.role === "admin" && (
        <Admin
          logout={handleLogout}
          users={users}
          teams={teams}
          tasks={tasks}
          addTask={addTask}
          deleteTask={deleteTask}
        />
      )}

      {currentUser?.role === "teamlead" && (
        <TeamLead
          logout={handleLogout}
          user={currentUser}
          teams={teams}
          tasks={tasks}
          addTask={addTask}
          deleteTask={deleteTask}
        />
      )}

      {currentUser?.role === "teammember" && (
        <TeamMember
          logout={handleLogout}
          user={currentUser}
          tasks={tasks}
          toggleTaskComplete={toggleTaskComplete}
        />
      )}
    </div>
  );
}

export default App;
