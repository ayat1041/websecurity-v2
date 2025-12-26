"use client";

import Link from "next/link";

export default function RCEPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <Link
        href="/"
        className="inline-block mb-6 text-blue-400 hover:text-blue-300"
      >
        ← Back to Home
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Remote Code Execution (RCE)</h1>
        <p className="text-gray-300 mb-8">
          RCE allows attackers to execute arbitrary code on the server.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-gray-400 mb-2">Dangerous functions:</p>
              <code className="text-xs block text-red-400">
                eval(userInput)
                <br />
                new Function(userInput)
                <br />
                vm.runInNewContext(userInput)
                <br />
                child_process.exec(userInput)
              </code>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// VULNERABLE CODE:
// 1. eval() with user input
const result = eval(userInput)

// 2. new Function()
const fn = new Function(userInput)
fn()

// 3. vm.runInNewContext
const vm = require('vm')
vm.runInNewContext(userInput)

// 4. Deserialization
const obj = JSON.parse(userInput)
obj.constructor.constructor('return process')()
  .exit()

// Attack examples:
// userInput = "process.exit()"
// userInput = "require('fs').readFileSync('/etc/passwd')"
// userInput = "require('child_process').exec('rm -rf /')"
`}
              </code>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Code
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-green-400">✓ Never use eval()</p>
              <p className="text-sm text-green-400">✓ Sanitize all inputs</p>
              <p className="text-sm text-green-400">✓ Use sandboxing</p>
              <p className="text-sm text-green-400">
                ✓ Principle of least privilege
              </p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. NEVER USE eval()
// Instead of:
const result = eval(expression)
// Use a math parser:
import mathjs from 'mathjs'
const result = mathjs.evaluate(expression)

// 2. VALIDATE & WHITELIST
const allowedOperations = ['+', '-', '*', '/']
if (!allowedOperations.includes(op)) {
  throw new Error('Invalid operation')
}

// 3. SANDBOXING
import { VM } from 'vm2'
const vm = new VM({
  timeout: 1000,
  sandbox: { /* limited scope */ }
})

// 4. SEPARATE PROCESSES
// Run untrusted code in isolated process
import { Worker } from 'worker_threads'

// 5. CONTAINER ISOLATION
// Run in Docker container with:
// - No network access
// - Limited CPU/memory
// - Read-only filesystem

// 6. INPUT VALIDATION
const safeInput = /^[0-9+\\-*/() ]+$/
if (!safeInput.test(input)) {
  throw new Error('Invalid input')
}`}
              </code>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">RCE Attack Vectors</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>eval() Injection:</strong> Direct code execution
            </li>
            <li>
              <strong>Command Injection:</strong> Via exec(), spawn()
            </li>
            <li>
              <strong>Deserialization:</strong> Unsafe object deserialization
            </li>
            <li>
              <strong>Template Injection:</strong> Server-side template engines
            </li>
            <li>
              <strong>File Upload:</strong> Uploading executable files
            </li>
            <li>
              <strong>Dependency Vulnerabilities:</strong> Outdated packages
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Never use eval(), new Function(), vm.runInNewContext()</li>
            <li>✓ Validate and sanitize all inputs</li>
            <li>✓ Use safe alternatives (mathjs, vm2)</li>
            <li>✓ Implement sandboxing and isolation</li>
            <li>✓ Run with minimal privileges</li>
            <li>✓ Keep dependencies updated</li>
            <li>✓ Use security linters (ESLint security plugin)</li>
            <li>✓ Implement Web Application Firewall (WAF)</li>
            <li>✓ Monitor and log execution attempts</li>
            <li>✓ Use containerization (Docker)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
