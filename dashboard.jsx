import { useState } from "react";

const initialUsers = [
  { id: 1, name: "Alex Doe", email: "alex@example.com", role: "Admin" },
  { id: 2, name: "Maria Lee", email: "maria@example.com", role: "Editor" },
  { id: 3, name: "John Smith", email: "john@example.com", role: "Viewer" },
];

function Dashboard({ user, onLogout }) {
  const [page, setPage] = useState("overview");
  const [currentUser, setCurrentUser] = useState(user);
  const [profileName, setProfileName] = useState(user.name);
  const [profileEmail, setProfileEmail] = useState(user.email);
  const [settingsMessage, setSettingsMessage] = useState("");
  const [users, setUsers] = useState(initialUsers);
  const [newUser, setNewUser] = useState({ name: "", email: "", role: "Viewer" });

  const handleSettingsSave = (event) => {
    event.preventDefault();
    setCurrentUser({ name: profileName || "User", email: profileEmail });
    setSettingsMessage("Settings saved successfully.");
  };

  const handleAddUser = (event) => {
    event.preventDefault();
    if (!newUser.name.trim() || !newUser.email.trim()) {
      return;
    }
    setUsers((prev) => [
      ...prev,
      { id: prev.length + 1, name: newUser.name.trim(), email: newUser.email.trim(), role: newUser.role },
    ]);
    setNewUser({ name: "", email: "", role: "Viewer" });
  };

  const handleRemoveUser = (id) => {
    setUsers((prev) => prev.filter((item) => item.id !== id));
  };

  const renderOverview = () => (
    <div>
      <h2>Overview</h2>
      <p style={{ marginBottom: "12px" }}>
        Welcome back, <strong>{currentUser.name}</strong>.
      </p>
      <p style={{ marginBottom: "24px" }}>Your login email is <strong>{currentUser.email}</strong>.</p>
      <div style={{ display: "grid", gap: "16px" }}>
        <div style={{ padding: "18px", border: "1px solid #ddd", borderRadius: "10px" }}>
          <h3>Account status</h3>
          <p>You are signed in and can manage the dashboard.</p>
        </div>
        <div style={{ padding: "18px", border: "1px solid #ddd", borderRadius: "10px" }}>
          <h3>User count</h3>
          <p>{users.length} users are active in the team.</p>
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div>
      <h2>Settings</h2>
      <form onSubmit={handleSettingsSave} style={{ display: "grid", gap: "12px" }}>
        <label style={{ display: "grid", gap: "8px" }}>
          Name
          <input
            type="text"
            value={profileName}
            onChange={(e) => setProfileName(e.target.value)}
            style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          />
        </label>

        <label style={{ display: "grid", gap: "8px" }}>
          Email
          <input
            type="email"
            value={profileEmail}
            onChange={(e) => setProfileEmail(e.target.value)}
            style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          />
        </label>

        <button type="submit" style={{ padding: "12px 16px", borderRadius: "8px", background: "#2563eb", color: "white", border: "none" }}>
          Save Settings
        </button>
      </form>
      {settingsMessage && (
        <div style={{ marginTop: "12px", color: "#166534", background: "#dcfce7", padding: "12px", borderRadius: "8px" }}>
          {settingsMessage}
        </div>
      )}
    </div>
  );

  const renderUsers = () => (
    <div>
      <h2>Users</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Name</th>
            <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Email</th>
            <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Role</th>
            <th style={{ border: "1px solid #ddd", padding: "10px", textAlign: "left" }}>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((item) => (
            <tr key={item.id}>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.name}</td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.email}</td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>{item.role}</td>
              <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                <button onClick={() => handleRemoveUser(item.id)} style={{ padding: "8px 12px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#f8fafc" }}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <form onSubmit={handleAddUser} style={{ display: "grid", gap: "12px" }}>
        <h3>Add user</h3>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser((prev) => ({ ...prev, name: e.target.value }))}
          style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser((prev) => ({ ...prev, email: e.target.value }))}
          style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
          required
        />
        <select
          value={newUser.role}
          onChange={(e) => setNewUser((prev) => ({ ...prev, role: e.target.value }))}
          style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}
        >
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Viewer">Viewer</option>
        </select>
        <button type="submit" style={{ padding: "12px 16px", borderRadius: "8px", background: "#2563eb", color: "white", border: "none" }}>
          Add user
        </button>
      </form>
    </div>
  );

  return (
    <div style={{ maxWidth: "920px", margin: "0 auto", padding: "24px" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back, <strong>{currentUser.name}</strong></p>
          <p style={{ color: "#6b7280" }}>{currentUser.email}</p>
        </div>

        <button onClick={onLogout} style={{ padding: "12px 16px", borderRadius: "8px", background: "#ef4444", color: "white", border: "none", cursor: "pointer" }}>
          Logout
        </button>
      </header>

      <nav style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        {[
          { key: "overview", label: "Overview" },
          { key: "settings", label: "Settings" },
          { key: "users", label: "Users" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setPage(tab.key)}
            style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "none",
              background: page === tab.key ? "#2563eb" : "#f3f4f6",
              color: page === tab.key ? "white" : "black",
              cursor: "pointer",
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      <section style={{ padding: "24px", border: "1px solid #e5e7eb", borderRadius: "16px", background: "white" }}>
        {page === "overview" && renderOverview()}
        {page === "settings" && renderSettings()}
        {page === "users" && renderUsers()}
      </section>
    </div>
  );
}

export default Dashboard;
