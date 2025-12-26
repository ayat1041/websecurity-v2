"use client";

import { useState } from "react";
import Link from "next/link";

export default function PrivilegeEscalationPage() {
  const [userRole, setUserRole] = useState("user");
  const [result, setResult] = useState("");

  const handleVulnerableAccess = async () => {
    // VULNERABLE: Client-side role check only
    if (userRole === "admin") {
      setResult("✅ Access granted to admin panel");
    } else {
      setResult("❌ Access denied");
    }
  };

  const handleAttack = () => {
    // Attacker modifies client-side role
    setUserRole("admin");
    setResult("🚨 Attacker changed role to admin in browser!");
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
        <h1 className="text-4xl font-bold mb-4">Privilege Escalation</h1>
        <p className="text-gray-300 mb-8">
          Privilege escalation allows users to gain unauthorized access to
          higher-level permissions.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4">
              <div className="bg-gray-800 p-4 rounded mb-4">
                <p className="text-sm">
                  Current Role:{" "}
                  <span className="text-red-400 font-bold">{userRole}</span>
                </p>
              </div>
              <button
                onClick={handleVulnerableAccess}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded mb-2"
              >
                Access Admin Panel
              </button>
              <button
                onClick={handleAttack}
                className="w-full bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded"
              >
                🎭 Simulate Attack
              </button>
            </div>
            {result && (
              <div className="bg-gray-800 p-4 rounded mb-4">{result}</div>
            )}
            <div className="text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// CLIENT-SIDE (Vulnerable):
if (user.role === 'admin') {
  showAdminPanel()
}

// API ROUTE (Vulnerable):
export async function POST(req) {
  const { userId, role } = await req.json()
  
  // No server-side verification!
  if (role === 'admin') {
    return adminData
  }
}

// Attack:
// 1. Open browser devtools
// 2. Modify localStorage
localStorage.setItem('role', 'admin')
// 3. Modify request payload
fetch('/api/admin', {
  body: JSON.stringify({ role: 'admin' })
})`}
              </code>
            </div>
          </div>

          {/* Secure Version */}
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Code
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm">Role verified server-side</p>
              <p className="text-green-400 text-xs mt-2">✓ Token validation</p>
              <p className="text-green-400 text-xs">✓ Database role check</p>
              <p className="text-green-400 text-xs">✓ Permission middleware</p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// SERVER-SIDE VERIFICATION:
export async function POST(req) {
  // 1. Verify JWT token
  const token = req.cookies.get('auth')
  const decoded = await verifyToken(token)
  
  // 2. Check role from database
  const user = await db.users.findOne({
    id: decoded.userId
  })
  
  // 3. Verify permissions
  if (user.role !== 'admin') {
    return Response.json(
      { error: 'Unauthorized' },
      { status: 403 }
    )
  }
  
  return adminData
}

// MIDDLEWARE:
const requireAdmin = async (req) => {
  const user = await getCurrentUser(req)
  if (!user || user.role !== 'admin') {
    throw new UnauthorizedError()
  }
}

// ROLE-BASED ACCESS CONTROL:
const permissions = {
  admin: ['read', 'write', 'delete'],
  user: ['read'],
  guest: []
}

function hasPermission(role, action) {
  return permissions[role]?.includes(action)
}`}
              </code>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Privilege Escalation Types</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Vertical:</strong> Gaining higher-level privileges (user →
              admin)
            </li>
            <li>
              <strong>Horizontal:</strong> Accessing resources of same privilege
              level (user A → user B)
            </li>
            <li>
              <strong>IDOR:</strong> Insecure Direct Object Reference
            </li>
            <li>
              <strong>Parameter Tampering:</strong> Modifying request parameters
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Always verify permissions server-side</li>
            <li>✓ Use JWT tokens with role claims</li>
            <li>✓ Implement role-based access control (RBAC)</li>
            <li>✓ Never trust client-side data</li>
            <li>✓ Use middleware for authorization</li>
            <li>✓ Implement principle of least privilege</li>
            <li>✓ Log all privilege escalation attempts</li>
            <li>✓ Regular security audits</li>
            <li>
              ✓ Use attribute-based access control (ABAC) for complex scenarios
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
