import { useEffect, useState } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [roles, setRoles] = useState([]);
  const [memberships, setMemberships] = useState([]);

  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [teamName, setTeamName] = useState("");
  const [roleName, setRoleName] = useState("");

  const [selectedPermissions, setSelectedPermissions] = useState([]);

  const [selectedUser, setSelectedUser] = useState("");
  const [selectedTeam, setSelectedTeam] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const [permissions, setPermissions] = useState([]);

  // 🔥 Button states
  const [userStatus, setUserStatus] = useState("idle");
  const [teamStatus, setTeamStatus] = useState("idle");
  const [roleStatus, setRoleStatus] = useState("idle");
  const [assignStatus, setAssignStatus] = useState("idle");

  const permissionOptions = [
    "CREATE_TASK",
    "EDIT_TASK",
    "DELETE_TASK",
    "VIEW_ONLY",
  ];

  // ================= FETCH =================
  const fetchData = async () => {
    const u = await fetch("http://localhost:5000/api/users");
    const t = await fetch("http://localhost:5000/api/teams");
    const r = await fetch("http://localhost:5000/api/roles");

    setUsers(await u.json());
    setTeams(await t.json());
    setRoles(await r.json());
  };

  const fetchMemberships = async () => {
    const res = await fetch("http://localhost:5000/api/membership");
    setMemberships(await res.json());
  };

  useEffect(() => {
    fetchData();
    fetchMemberships();
  }, []);

  // ================= ACTIONS =================

  const createUser = async () => {
    setUserStatus("loading");

    await fetch("http://localhost:5000/api/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: userName, email: userEmail }),
    });

    setUserName("");
    setUserEmail("");
    fetchData();

    setUserStatus("success");
    setTimeout(() => setUserStatus("idle"), 2000);
  };

  const createTeam = async () => {
    setTeamStatus("loading");

    await fetch("http://localhost:5000/api/teams", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: teamName }),
    });

    setTeamName("");
    fetchData();

    setTeamStatus("success");
    setTimeout(() => setTeamStatus("idle"), 2000);
  };

  const togglePermission = (perm) => {
    setSelectedPermissions((prev) =>
      prev.includes(perm)
        ? prev.filter((p) => p !== perm)
        : [...prev, perm]
    );
  };

  const createRole = async () => {
    setRoleStatus("loading");

    await fetch("http://localhost:5000/api/roles", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: roleName,
        permissions: selectedPermissions,
      }),
    });

    setRoleName("");
    setSelectedPermissions([]);
    fetchData();

    setRoleStatus("success");
    setTimeout(() => setRoleStatus("idle"), 2000);
  };

  const assignRole = async () => {
    if (!selectedUser || !selectedTeam || !selectedRole) {
      alert("Select all fields!");
      return;
    }

    setAssignStatus("loading");

    await fetch("http://localhost:5000/api/membership", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userId: selectedUser,
        teamId: selectedTeam,
        roleId: selectedRole,
      }),
    });

    fetchMemberships();

    setAssignStatus("success");
    setTimeout(() => setAssignStatus("idle"), 2000);
  };

  const getPermissions = async () => {
    const res = await fetch(
      `http://localhost:5000/api/permissions?userId=${selectedUser}&teamId=${selectedTeam}`
    );

    const data = await res.json();
    setPermissions(data.permissions || []);
  };

  const formatPermission = (p) =>
    p.replace("_", " ").toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

  // ================= UI =================
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-8">
        RBAC Dashboard
      </h1>

      <div className="grid lg:grid-cols-2 gap-6">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          {/* USER */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Create User</h2>
            <div className="flex gap-2">
              <input className="input" placeholder="Name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <input className="input" placeholder="Email"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
              />
              <button onClick={createUser} className="btn-green">
                {userStatus === "loading"
                  ? "Creating..."
                  : userStatus === "success"
                  ? "Created"
                  : "Create"}
              </button>
            </div>
          </div>

          {/* TEAM */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Create Team</h2>
            <div className="flex gap-2">
              <input className="input"
                placeholder="Team Name"
                value={teamName}
                onChange={(e) => setTeamName(e.target.value)}
              />
              <button onClick={createTeam} className="btn-green">
                {teamStatus === "loading"
                  ? "Creating..."
                  : teamStatus === "success"
                  ? "Created "
                  : "Create"}
              </button>
            </div>
          </div>

          {/* ROLE */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Create Role</h2>

            <input
              className="input mb-3"
              placeholder="Role Name"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
            />

            <div className="flex flex-wrap gap-2 mb-3">
              {permissionOptions.map((perm) => (
                <span
                  key={perm}
                  onClick={() => togglePermission(perm)}
                  className={`cursor-pointer px-3 py-1 rounded-full text-sm ${
                    selectedPermissions.includes(perm)
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {perm}
                </span>
              ))}
            </div>

            <button onClick={createRole} className="btn-blue">
              {roleStatus === "loading"
                ? "Creating..."
                : roleStatus === "success"
                ? "Created "
                : "Create Role"}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">

          {/* ASSIGN ROLE */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Assign Role</h2>

            <select className="input" onChange={(e) => setSelectedUser(e.target.value)}>
              <option>Select User</option>
              {users.map((u) => (
                <option key={u._id} value={u._id}>{u.name}</option>
              ))}
            </select>

            <select className="input mt-2" onChange={(e) => setSelectedTeam(e.target.value)}>
              <option>Select Team</option>
              {teams.map((t) => (
                <option key={t._id} value={t._id}>{t.name}</option>
              ))}
            </select>

            <select className="input mt-2" onChange={(e) => setSelectedRole(e.target.value)}>
              <option>Select Role</option>
              {roles.map((r) => (
                <option key={r._id} value={r._id}>{r.name}</option>
              ))}
            </select>

            <button onClick={assignRole} className="btn-blue mt-3 w-full">
              {assignStatus === "loading"
                ? "Assigning..."
                : assignStatus === "success"
                ? "Assigned"
                : "Assign Role"}
            </button>
          </div>

          {/* ASSIGNMENTS */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Assignments</h2>

            {memberships.length === 0 ? (
              <p className="text-gray-500">No assignments yet</p>
            ) : (
              memberships.map((m) => (
                <div key={m._id}
                  className="flex justify-between border p-2 rounded mb-2">
                  <span>{m.userId?.name} → {m.teamId?.name}</span>
                  <span className="bg-blue-500 text-white px-2 rounded">
                    {m.roleId?.name}
                  </span>
                </div>
              ))
            )}
          </div>

          {/* PERMISSIONS */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h2 className="font-semibold mb-3">Permissions</h2>

            <button onClick={getPermissions} className="btn-dark w-full mb-3">
              Fetch Permissions
            </button>

            <div className="flex flex-wrap gap-2">
              {permissions.map((p) => (
                <span key={p}
                  className="bg-green-500 text-white px-3 py-1 rounded-full">
                  {formatPermission(p)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}