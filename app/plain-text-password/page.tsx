"use client";

import { useState } from "react";
import Link from "next/link";

export default function PlainTextPasswordPage() {
  const [password, setPassword] = useState("");
  const [storedPassword, setStoredPassword] = useState("");
  const [hashedPassword, setHashedPassword] = useState("");

  const handleVulnerableStore = () => {
    // VULNERABLE: Storing password in plain text
    setStoredPassword(password);
  };

  const handleSecureStore = async () => {
    // SECURE: Hashing password before storage
    // In real app, this would be done server-side
    const mockHash = `$2b$10$${btoa(password).substring(0, 53)}`;
    setHashedPassword(mockHash);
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
        <h1 className="text-4xl font-bold mb-4">Plain Text Password Storage</h1>
        <p className="text-gray-300 mb-8">
          Storing passwords in plain text is a critical security vulnerability.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Enter password..."
              />
              <button
                onClick={handleVulnerableStore}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Store Password (Vulnerable)
              </button>
            </div>
            {storedPassword && (
              <div className="bg-gray-800 p-4 rounded">
                <p className="text-red-400 font-bold mb-2">
                  Stored in Database:
                </p>
                <code className="text-sm">{storedPassword}</code>
              </div>
            )}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// VULNERABLE CODE:
await db.users.create({
  username: 'user',
  password: plainTextPassword
})

// Risks:
// 1. Database breach exposes all passwords
// 2. Admins can see user passwords
// 3. Logs may contain passwords
// 4. Backups contain plain text passwords
// 5. Password reuse across sites`}
              </code>
            </div>
          </div>

          {/* Secure Version */}
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Code
            </h2>
            <div className="mb-4">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Enter password..."
              />
              <button
                onClick={handleSecureStore}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                Store Password (Secure)
              </button>
            </div>
            {hashedPassword && (
              <div className="bg-gray-800 p-4 rounded">
                <p className="text-green-400 font-bold mb-2">
                  Stored in Database:
                </p>
                <code className="text-xs break-all">{hashedPassword}</code>
              </div>
            )}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// SECURE CODE - Using bcrypt:
import bcrypt from 'bcrypt'

const saltRounds = 10
const hash = await bcrypt.hash(password, saltRounds)

await db.users.create({
  username: 'user',
  passwordHash: hash
})

// Verification:
const isValid = await bcrypt.compare(
  inputPassword, 
  storedHash
)

// Using argon2 (even better):
import argon2 from 'argon2'
const hash = await argon2.hash(password)`}
              </code>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">
            Password Storage Best Practices
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Use bcrypt or argon2:</strong> Industry-standard password
              hashing algorithms
            </li>
            <li>
              <strong>Salt passwords:</strong> Add random data before hashing
            </li>
            <li>
              <strong>Use appropriate cost factor:</strong> Balance security and
              performance
            </li>
            <li>
              <strong>Never decrypt passwords:</strong> Only verify by comparing
              hashes
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">
            Recommended Algorithms
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              ✓ <strong>Argon2:</strong> Winner of Password Hashing Competition
              (best choice)
            </li>
            <li>
              ✓ <strong>bcrypt:</strong> Widely used, well-tested, good choice
            </li>
            <li>
              ✓ <strong>scrypt:</strong> Good alternative, resource-intensive
            </li>
            <li>
              ✓ <strong>PBKDF2:</strong> NIST-approved, but slower than others
            </li>
            <li>
              ❌ <strong>MD5/SHA1:</strong> Never use for passwords (too fast)
            </li>
            <li>
              ❌ <strong>Plain SHA-256:</strong> Too fast without key stretching
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">
            Additional Security Measures
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Enforce strong password policies</li>
            <li>✓ Implement multi-factor authentication (MFA)</li>
            <li>✓ Use password strength meters</li>
            <li>✓ Check against known breach databases (Have I Been Pwned)</li>
            <li>✓ Implement account lockout after failed attempts</li>
            <li>✓ Use HTTPS for all password transmissions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
