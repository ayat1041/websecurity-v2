"use client";

import { useState } from "react";
import Link from "next/link";

export default function ParameterInjectionPage() {
  const [param, setParam] = useState("");
  const [result, setResult] = useState("");

  const handleVulnerableRequest = async () => {
    const response = await fetch(`/api/data?filter=${param}`);
    const data = await response.json();
    setResult(JSON.stringify(data, null, 2));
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
        <h1 className="text-4xl font-bold mb-4">Parameter Injection</h1>
        <p className="text-gray-300 mb-4">
          Attackers manipulate URL parameters or form data to alter application
          behavior.
        </p>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-3 mb-8">
          <p className="text-yellow-400 text-sm">
            Try:{" "}
            <code className="bg-gray-800 px-2 py-1 rounded">
              ../../etc/passwd
            </code>{" "}
            or <code className="bg-gray-800 px-2 py-1 rounded">admin=true</code>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4">
              <input
                type="text"
                value={param}
                onChange={(e) => setParam(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Enter parameter..."
              />
              <button
                onClick={handleVulnerableRequest}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Send Request (Vulnerable)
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
const filter = req.query.filter
const file = req.query.file

// Path traversal:
const content = fs.readFileSync(
  \`./data/\${file}\`
)

// Parameter pollution:
const isAdmin = req.query.admin === 'true'

// Attack examples:
// ?file=../../etc/passwd
// ?admin=true
// ?userId[]=1&userId[]=2
// ?price=-1000`}
              </code>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Code
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-green-400">✓ Input validated</p>
              <p className="text-sm text-green-400">✓ Whitelist approach</p>
              <p className="text-sm text-green-400">✓ Type checking</p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. WHITELIST VALIDATION:
const allowedFiles = ['data.txt', 'info.json']
if (!allowedFiles.includes(file)) {
  throw new Error('Invalid file')
}

// 2. TYPE CHECKING:
const userId = parseInt(req.query.userId)
if (isNaN(userId) || userId < 1) {
  throw new Error('Invalid ID')
}

// 3. PATH SANITIZATION:
import path from 'path'
const safePath = path.normalize(file)
  .replace(/^(\\.\\.[\\ろ])+/, '')

// 4. SCHEMA VALIDATION:
import { z } from 'zod'
const schema = z.object({
  price: z.number().positive(),
  quantity: z.number().min(1).max(100)
})

// 5. REGEX VALIDATION:
const alphanumeric = /^[a-zA-Z0-9]+$/
if (!alphanumeric.test(input)) {
  throw new Error('Invalid input')
}`}
              </code>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Parameter Injection Types</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Path Traversal:</strong> ../../../etc/passwd
            </li>
            <li>
              <strong>Parameter Pollution:</strong> Multiple same-name
              parameters
            </li>
            <li>
              <strong>Type Confusion:</strong> Sending array instead of string
            </li>
            <li>
              <strong>Range Bypass:</strong> Negative numbers, overflow
            </li>
            <li>
              <strong>Logic Bypass:</strong> admin=true, debug=1
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Validate all input parameters</li>
            <li>✓ Use whitelist approach</li>
            <li>✓ Implement type checking</li>
            <li>✓ Sanitize file paths</li>
            <li>✓ Use schema validation libraries (Zod, Joi)</li>
            <li>✓ Never trust user input</li>
            <li>✓ Implement proper error handling</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
