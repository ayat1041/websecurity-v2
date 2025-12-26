"use client";

import { useState } from "react";
import Link from "next/link";

export default function SQLInjectionPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [result, setResult] = useState("");

  const handleVulnerableLogin = async () => {
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult("Login failed");
    }
  };

  const handleSecureLogin = async () => {
    try {
      const response = await fetch("/api/secure-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();
      setResult(JSON.stringify(data, null, 2));
    } catch (error) {
      setResult("Login failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <Link
        href="/"
        className="inline-block mb-6 text-blue-400 hover:text-blue-300"
      >
        ← Back to Home
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">SQL Injection</h1>
        <p className="text-gray-300 mb-4">
          SQL injection allows attackers to manipulate database queries.
        </p>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-3 mb-8">
          <p className="text-yellow-400 text-sm">
            Try:{" "}
            <code className="bg-gray-800 px-2 py-1 rounded">
              admin' OR '1'='1
            </code>{" "}
            as username
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4 space-y-2">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Username"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Password"
              />
              <button
                onClick={handleVulnerableLogin}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Login (Vulnerable)
              </button>
            </div>
            {result && (
              <pre className="bg-gray-800 p-4 rounded text-xs overflow-x-auto">
                {result}
              </pre>
            )}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// VULNERABLE CODE:
const query = \`
  SELECT * FROM users 
  WHERE username = '\${username}' 
  AND password = '\${password}'
\`
db.query(query)

// Attack:
// username: admin' OR '1'='1
// Results in:
SELECT * FROM users 
WHERE username = 'admin' OR '1'='1' 
AND password = ''
// '1'='1' is always true!

// Other attacks:
// ' OR '1'='1' --
// '; DROP TABLE users; --
// ' UNION SELECT * FROM passwords --`}
              </code>
            </div>
          </div>

          {/* Secure Version */}
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Code
            </h2>
            <div className="mb-4 space-y-2">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Username"
              />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Password"
              />
              <button
                onClick={handleSecureLogin}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                Login (Secure)
              </button>
            </div>
            {result && (
              <pre className="bg-gray-800 p-4 rounded text-xs overflow-x-auto">
                {result}
              </pre>
            )}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// SECURE CODE - Parameterized Queries:
const query = \`
  SELECT * FROM users 
  WHERE username = ? AND password = ?
\`
db.query(query, [username, password])

// OR using ORM (Prisma):
const user = await prisma.user.findFirst({
  where: {
    username: username,
    password: password
  }
})

// Input validation:
const isValidUsername = /^[a-zA-Z0-9_]+$/.test(username)
if (!isValidUsername) {
  throw new Error('Invalid username')
}

// Use stored procedures:
CALL sp_login(?, ?)`}
              </code>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">SQL Injection Attack Types</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Classic SQLi:</strong> Direct manipulation of SQL queries
            </li>
            <li>
              <strong>Blind SQLi:</strong> No error messages, attacker infers
              data from responses
            </li>
            <li>
              <strong>Time-based Blind:</strong> Using database sleep functions
              to infer data
            </li>
            <li>
              <strong>Union-based:</strong> Using UNION to combine results from
              multiple queries
            </li>
            <li>
              <strong>Stacked Queries:</strong> Executing multiple statements
              separated by semicolons
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Always use parameterized queries/prepared statements</li>
            <li>✓ Use ORM frameworks (Prisma, Sequelize, TypeORM)</li>
            <li>✓ Validate and sanitize all user inputs</li>
            <li>✓ Use principle of least privilege for database accounts</li>
            <li>✓ Implement input validation with whitelist approach</li>
            <li>✓ Use stored procedures when possible</li>
            <li>✓ Escape special characters if dynamic SQL is unavoidable</li>
            <li>✓ Implement Web Application Firewall (WAF)</li>
            <li>✓ Never display detailed error messages to users</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
