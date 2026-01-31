import React, { useState } from "react";

function Login({ users = [], setCurrentUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please enter both email and password");
      return;
    }

    const user = users.find(
      (u) => u.email === trimmedEmail && u.password === trimmedPassword
    );

    if (user) {
      // store the authenticated user object
      setCurrentUser({ email: user.email, name: user.name, role: user.role });
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="login-form">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>

        {error && (
          <p style={{ color: "red", marginTop: 12 }}>{error}</p>
        )}
      </form>

      <div style={{ marginTop: 16 }}>
        <small>Test accounts:</small>
        <ul>
          <li>admin@gmail.com / admin123 (admin)</li>
          <li>lead@gmail.com / lead123 (teamlead)</li>
          <li>member@gmail.com / member123 (teammember)</li>
        </ul>
      </div>
    </div>
  );
}

export default Login;
