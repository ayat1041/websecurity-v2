"use client";

import { useState } from "react";
import Link from "next/link";

export default function XSSPage() {
  const [userInput, setUserInput] = useState("");
  const [displayedContent, setDisplayedContent] = useState("");
  const [secureContent, setSecureContent] = useState("");

  // VULNERABLE: Directly injecting user input into DOM
  const handleVulnerableSubmit = () => {
    setDisplayedContent(userInput);
  };

  // SECURE: Properly sanitizing and encoding user input
  const handleSecureSubmit = () => {
    // React automatically escapes content when using JSX
    // For additional security, you can use DOMPurify library
    const sanitized = userInput
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;");
    setSecureContent(sanitized);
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
        <h1 className="text-4xl font-bold mb-4">Cross-Site Scripting (XSS)</h1>
        <p className="text-gray-300 mb-8">
          XSS attacks inject malicious scripts into web pages. Try entering:{" "}
          <code className="bg-gray-800 px-2 py-1 rounded">
            &lt;img src=x onerror=alert('XSS')&gt;
          </code>
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Enter your name..."
              />
              <button
                onClick={handleVulnerableSubmit}
                className="mt-2 w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Submit (Vulnerable)
              </button>
            </div>
            {/* VULNERABILITY: Using dangerouslySetInnerHTML without sanitization */}
            {displayedContent && (
              <div
                className="bg-gray-800 p-4 rounded"
                dangerouslySetInnerHTML={{
                  __html: `Hello, ${displayedContent}!`,
                }}
              />
            )}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded">
                {`// VULNERABLE CODE:
dangerouslySetInnerHTML={{ __html: userInput }}
// This allows script execution!`}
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
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Enter your name..."
              />
              <button
                onClick={handleSecureSubmit}
                className="mt-2 w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                Submit (Secure)
              </button>
            </div>
            {/* SECURE: React automatically escapes content */}
            {secureContent && (
              <div className="bg-gray-800 p-4 rounded">
                Hello, {secureContent}!
              </div>
            )}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// SECURE CODE:
// 1. Use React's JSX (auto-escapes)
<div>Hello, {userInput}!</div>

// 2. Manual sanitization
const sanitize = (str) => str
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  
// 3. Use Content Security Policy (CSP)
// 4. Use libraries like DOMPurify`}
              </code>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Types of XSS Attacks</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Stored XSS:</strong> Malicious script is stored on the
              server (e.g., in a database)
            </li>
            <li>
              <strong>Reflected XSS:</strong> Script is reflected off a web
              server (e.g., in URL parameters)
            </li>
            <li>
              <strong>DOM-based XSS:</strong> Vulnerability exists in
              client-side code
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Always sanitize and encode user input</li>
            <li>✓ Use Content Security Policy (CSP) headers</li>
            <li>✓ Avoid using dangerouslySetInnerHTML</li>
            <li>✓ Use libraries like DOMPurify for HTML sanitization</li>
            <li>✓ Implement proper output encoding based on context</li>
            <li>✓ Use HTTP-only cookies for sensitive data</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
