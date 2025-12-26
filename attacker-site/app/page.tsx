"use client";

import Link from "next/link";

export default function AttackerHome() {
  return (
    <div className="min-h-screen bg-black text-green-400 p-8 font-mono">
      <div className="max-w-4xl mx-auto">
        <div className="border-2 border-green-500 p-6 rounded-lg bg-gray-900/50">
          <h1 className="text-3xl font-bold mb-2 text-red-500 animate-pulse">
            ⚠️ ATTACKER SITE ⚠️
          </h1>
          <p className="text-sm mb-6 text-gray-400">
            (Educational demonstration - Malicious site simulation)
          </p>

          <div className="space-y-4">
            <div className="bg-red-900/20 border border-red-500 p-4 rounded">
              <h2 className="text-xl font-bold mb-2 text-red-400">
                ⚡ Available Attacks
              </h2>
              <p className="text-sm mb-4">
                This site demonstrates how attackers exploit vulnerabilities
              </p>
            </div>

            <div className="grid gap-4">
              <Link
                href="/csrf-attack"
                className="block p-4 border border-green-500 rounded hover:bg-green-900/20 transition"
              >
                <h3 className="font-bold text-lg mb-1">1. CSRF Attack</h3>
                <p className="text-sm text-gray-400">
                  Cross-Site Request Forgery - Auto-submit malicious form
                </p>
              </Link>

              <Link
                href="/clickjacking"
                className="block p-4 border border-green-500 rounded hover:bg-green-900/20 transition"
              >
                <h3 className="font-bold text-lg mb-1">2. Clickjacking</h3>
                <p className="text-sm text-gray-400">
                  Invisible iframe overlay to trick users
                </p>
              </Link>

              <Link
                href="/tabnabbing"
                className="block p-4 border border-green-500 rounded hover:bg-green-900/20 transition"
              >
                <h3 className="font-bold text-lg mb-1">3. Tabnabbing</h3>
                <p className="text-sm text-gray-400">
                  Redirect parent window after opening link
                </p>
              </Link>

              <Link
                href="/phishing"
                className="block p-4 border border-green-500 rounded hover:bg-green-900/20 transition"
              >
                <h3 className="font-bold text-lg mb-1">4. Phishing Page</h3>
                <p className="text-sm text-gray-400">
                  Fake login page to steal credentials
                </p>
              </Link>

              <Link
                href="/cookie-stealer"
                className="block p-4 border border-green-500 rounded hover:bg-green-900/20 transition"
              >
                <h3 className="font-bold text-lg mb-1">5. Cookie Stealer</h3>
                <p className="text-sm text-gray-400">
                  Endpoint that receives stolen cookies
                </p>
              </Link>
            </div>

            <div className="mt-8 p-4 bg-yellow-900/20 border border-yellow-500 rounded">
              <p className="text-yellow-400 text-sm">
                <strong>⚠️ EDUCATIONAL USE ONLY:</strong> This site demonstrates
                how attackers operate. Never use these techniques maliciously.
              </p>
            </div>

            <div className="mt-4 text-center">
              <a
                href="http://localhost:3000"
                className="inline-block px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                ← Back to Main Workshop Site
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
