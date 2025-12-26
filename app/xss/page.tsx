"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function XSSPage() {
  const [reflectedInput, setReflectedInput] = useState("");
  const [storedComment, setStoredComment] = useState("");
  const [comments, setComments] = useState<any[]>([]);
  const [domInput, setDomInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Load stored comments from API
    fetchComments();

    // Check URL for reflected XSS
    const params = new URLSearchParams(window.location.search);
    const search = params.get("search");
    if (search) {
      setSearchQuery(search);
    }
  }, []);

  const fetchComments = async () => {
    try {
      const response = await fetch("/api/xss/comments");
      const data = await response.json();
      setComments(data.comments || []);
    } catch (error) {
      console.error("Failed to fetch comments");
    }
  };

  // TYPE 1: REFLECTED XSS - VULNERABLE
  const handleReflectedVulnerable = () => {
    window.location.href = `/xss?search=${encodeURIComponent(reflectedInput)}`;
  };

  // TYPE 2: STORED XSS - VULNERABLE
  const handleStoredVulnerable = async () => {
    await fetch("/api/xss/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: storedComment, vulnerable: true }),
    });
    setStoredComment("");
    fetchComments();
  };

  // TYPE 2: STORED XSS - SECURE
  const handleStoredSecure = async () => {
    await fetch("/api/xss/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comment: storedComment, vulnerable: false }),
    });
    setStoredComment("");
    fetchComments();
  };

  // TYPE 3: DOM-BASED XSS - VULNERABLE
  const handleDomVulnerable = () => {
    const element = document.getElementById("dom-output-vulnerable");
    if (element) {
      element.innerHTML = domInput; // VULNERABLE!
    }
  };

  // TYPE 3: DOM-BASED XSS - SECURE
  const handleDomSecure = () => {
    const element = document.getElementById("dom-output-secure");
    if (element) {
      element.textContent = domInput; // SECURE!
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

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">
          Cross-Site Scripting (XSS) - All 3 Types
        </h1>
        <p className="text-gray-300 mb-4">
          XSS attacks inject malicious scripts into web pages.
        </p>
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-4 py-3 mb-8">
          <p className="text-yellow-400 text-sm font-bold">
            Try these payloads:{" "}
            <code className="bg-gray-800 px-2 py-1 rounded ml-2">
              &lt;img src=x onerror=alert('XSS')&gt;
            </code>
            <code className="bg-gray-800 px-2 py-1 rounded ml-2">
              &lt;script&gt;alert('XSS')&lt;/script&gt;
            </code>
          </p>
        </div>

        {/* TYPE 1: REFLECTED XSS */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-red-400">
            Type 1: Reflected XSS
          </h2>
          <p className="text-gray-400 mb-4">
            Script is reflected off the web server (e.g., search results, error
            messages)
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Vulnerable */}
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-red-400">
                ❌ Vulnerable
              </h3>
              <input
                type="text"
                value={reflectedInput}
                onChange={(e) => setReflectedInput(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Search..."
              />
              <button
                onClick={handleReflectedVulnerable}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Search (Vulnerable)
              </button>

              {searchQuery && (
                <div className="mt-4 bg-gray-800 p-4 rounded">
                  <p className="text-sm text-gray-400 mb-2">
                    Search results for:
                  </p>
                  <div
                    dangerouslySetInnerHTML={{
                      __html: `<strong>${searchQuery}</strong>`,
                    }}
                  />
                </div>
              )}

              <div className="mt-4 text-xs text-gray-400">
                <p className="font-bold text-red-400 mb-2">
                  Vulnerable Code:
                </p>
                <code className="block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                  {`// URL: /xss?search=<script>alert('XSS')</script>
<div dangerouslySetInnerHTML={{
  __html: searchParam
}} />

// The script executes immediately!`}
                </code>
              </div>
            </div>

            {/* Secure */}
            <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">
                ✅ Secure
              </h3>
              <input
                type="text"
                value={reflectedInput}
                onChange={(e) => setReflectedInput(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Search..."
              />
              <div className="w-full bg-green-600 px-4 py-2 rounded text-center">
                Search (Secure)
              </div>

              {searchQuery && (
                <div className="mt-4 bg-gray-800 p-4 rounded">
                  <p className="text-sm text-gray-400 mb-2">
                    Search results for:
                  </p>
                  <strong>{searchQuery}</strong>
                </div>
              )}

              <div className="mt-4 text-xs text-gray-400">
                <p className="font-bold text-green-400 mb-2">Secure Code:</p>
                <code className="block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                  {`// React automatically escapes
<div>
  <strong>{searchParam}</strong>
</div>

// Or manually encode:
const encoded = DOMPurify.sanitize(input)

// Output encoding:
const safe = param
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')`}
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* TYPE 2: STORED XSS */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-orange-400">
            Type 2: Stored XSS (Persistent)
          </h2>
          <p className="text-gray-400 mb-4">
            Malicious script is stored in database and executed for all users
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Vulnerable */}
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-red-400">
                ❌ Vulnerable Comments
              </h3>
              <textarea
                value={storedComment}
                onChange={(e) => setStoredComment(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2 h-20"
                placeholder="Post a comment..."
              />
              <button
                onClick={handleStoredVulnerable}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Post Comment (Vulnerable)
              </button>

              <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                {comments
                  .filter((c) => c.vulnerable)
                  .map((comment, idx) => (
                    <div key={idx} className="bg-gray-800 p-3 rounded">
                      <div
                        dangerouslySetInnerHTML={{ __html: comment.text }}
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(comment.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
              </div>

              <div className="mt-4 text-xs text-gray-400">
                <p className="font-bold text-red-400 mb-2">
                  Vulnerable Code:
                </p>
                <code className="block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                  {`// Storing without sanitization
await db.comments.create({
  text: userInput // No sanitization!
})

// Displaying with dangerouslySetInnerHTML
<div dangerouslySetInnerHTML={{
  __html: comment.text
}} />

// Every user who views gets XSS!`}
                </code>
              </div>
            </div>

            {/* Secure */}
            <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">
                ✅ Secure Comments
              </h3>
              <textarea
                value={storedComment}
                onChange={(e) => setStoredComment(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2 h-20"
                placeholder="Post a comment..."
              />
              <button
                onClick={handleStoredSecure}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                Post Comment (Secure)
              </button>

              <div className="mt-4 space-y-2 max-h-60 overflow-y-auto">
                {comments
                  .filter((c) => !c.vulnerable)
                  .map((comment, idx) => (
                    <div key={idx} className="bg-gray-800 p-3 rounded">
                      <div>{comment.text}</div>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(comment.timestamp).toLocaleString()}
                      </p>
                    </div>
                  ))}
              </div>

              <div className="mt-4 text-xs text-gray-400">
                <p className="font-bold text-green-400 mb-2">Secure Code:</p>
                <code className="block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                  {`// Sanitize before storing
import DOMPurify from 'isomorphic-dompurify'
const clean = DOMPurify.sanitize(userInput)
await db.comments.create({
  text: clean
})

// Display with React (auto-escapes)
<div>{comment.text}</div>

// Or encode manually
const escaped = text
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')`}
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* TYPE 3: DOM-BASED XSS */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-purple-400">
            Type 3: DOM-Based XSS
          </h2>
          <p className="text-gray-400 mb-4">
            Vulnerability exists in client-side JavaScript code
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Vulnerable */}
            <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-red-400">
                ❌ Vulnerable (innerHTML)
              </h3>
              <input
                type="text"
                value={domInput}
                onChange={(e) => setDomInput(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Enter content..."
              />
              <button
                onClick={handleDomVulnerable}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Update DOM (Vulnerable)
              </button>

              <div
                id="dom-output-vulnerable"
                className="mt-4 bg-gray-800 p-4 rounded min-h-[50px]"
              ></div>

              <div className="mt-4 text-xs text-gray-400">
                <p className="font-bold text-red-400 mb-2">
                  Vulnerable Code:
                </p>
                <code className="block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                  {`// VULNERABLE!
const elem = document.getElementById('output')
elem.innerHTML = userInput

// Hash-based XSS:
// example.com#<img src=x onerror=alert('XSS')>
const hash = location.hash.slice(1)
elem.innerHTML = hash

// All innerHTML usage is risky!`}
                </code>
              </div>
            </div>

            {/* Secure */}
            <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-green-400">
                ✅ Secure (textContent)
              </h3>
              <input
                type="text"
                value={domInput}
                onChange={(e) => setDomInput(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
                placeholder="Enter content..."
              />
              <button
                onClick={handleDomSecure}
                className="w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                Update DOM (Secure)
              </button>

              <div
                id="dom-output-secure"
                className="mt-4 bg-gray-800 p-4 rounded min-h-[50px]"
              ></div>

              <div className="mt-4 text-xs text-gray-400">
                <p className="font-bold text-green-400 mb-2">Secure Code:</p>
                <code className="block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                  {`// SECURE!
const elem = document.getElementById('output')
elem.textContent = userInput // Escapes HTML

// Or use createTextNode
const text = document.createTextNode(userInput)
elem.appendChild(text)

// React (auto-escapes):
<div>{userInput}</div>

// If HTML needed, sanitize first:
elem.innerHTML = DOMPurify.sanitize(input)`}
                </code>
              </div>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-2xl font-bold mb-4">XSS Prevention Summary</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-bold text-red-400 mb-2">
                1. Reflected XSS
              </h4>
              <ul className="text-sm space-y-1 text-gray-300">
                <li>✓ Validate input</li>
                <li>✓ Encode output</li>
                <li>✓ Use React/Vue (auto-escape)</li>
                <li>✓ Content Security Policy</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-orange-400 mb-2">2. Stored XSS</h4>
              <ul className="text-sm space-y-1 text-gray-300">
                <li>✓ Sanitize before storing</li>
                <li>✓ Encode on output</li>
                <li>✓ Use DOMPurify</li>
                <li>✓ HttpOnly cookies</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-purple-400 mb-2">
                3. DOM-Based XSS
              </h4>
              <ul className="text-sm space-y-1 text-gray-300">
                <li>✓ Never use innerHTML</li>
                <li>✓ Use textContent</li>
                <li>✓ Validate URL params</li>
                <li>✓ Avoid eval()</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
