import { useState } from "react";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Create Basic Auth credentials
      const encodedCredentials = btoa(
        `${username.trim()}:${password}`
      );

      console.log("Trying admin login...");

      // Check credentials with Spring Boot
      const response = await fetch(
        "http://localhost:8080/api/orders",
        {
          method: "GET",
          headers: {
            Authorization: `Basic ${encodedCredentials}`,
          },
        }
      );

      console.log("Server response:", response.status);

      if (response.status === 401 || response.status === 403) {
        setError("Username or password is incorrect!");
        return;
      }

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      // Create credentials object
      const adminCredentials = {
        username: username.trim(),
        password: password,
      };

      console.log("Sending credentials:", adminCredentials);

      // Send credentials to App.jsx
      if (typeof onLogin !== "function") {
        throw new Error("onLogin function is missing!");
      }

      onLogin(adminCredentials);

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message || "Cannot connect to the server."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8F5F0] px-4">

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">

        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mb-3 text-5xl">☕</div>

          <h1 className="text-3xl font-bold text-[#4B2E24]">
            Brew Haven
          </h1>

          <p className="mt-2 text-gray-500">
            Admin Dashboard Login
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="mb-5">
            <label className="mb-2 block font-semibold text-[#4B2E24]">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              autoComplete="username"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-[#C58B55] focus:ring-2 focus:ring-[#C58B55]/20"
              required
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="mb-2 block font-semibold text-[#4B2E24]">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="w-full rounded-lg border border-gray-300 p-3 outline-none transition focus:border-[#C58B55] focus:ring-2 focus:ring-[#C58B55]/20"
              required
            />
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#4B2E24] p-3 font-semibold text-white transition hover:bg-[#C58B55] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Checking..." : "Login"}
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          © 2026 Brew Haven. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;
