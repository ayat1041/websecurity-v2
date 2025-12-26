"use client";

import { useState } from "react";
import Link from "next/link";

export default function CSRFPage() {
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState("");

  const handleVulnerableTransfer = async () => {
    // VULNERABLE: No CSRF token validation
    try {
      const response = await fetch("/api/transfer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount }),
      });
      const data = await response.json();
      setResult(data.message);
    } catch (error) {
      setResult("Transfer failed");
    }
  };

  const handleSecureTransfer = async () => {
    // SECURE: Using CSRF token
    try {
      // Get CSRF token from server
      const tokenResponse = await fetch("/api/csrf-token");
      const { token } = await tokenResponse.json();

      const response = await fetch("/api/secure-transfer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": token,
        },
        body: JSON.stringify({ amount }),
      });
      const data = await response.json();
      setResult(data.message);
    } catch (error) {
      setResult("Transfer failed");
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
        <h1 className="text-4xl font-bold mb-4">
          Cross-Site Request Forgery (CSRF)
        </h1>
        <p className="text-gray-300 mb-8">
          CSRF attacks trick users into performing unwanted actions on
          authenticated websites.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Transfer amount..."
              />
              <button
                onClick={handleVulnerableTransfer}
                className="mt-2 w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Transfer Money (Vulnerable)
              </button>
            </div>
            {result && <div className="bg-gray-800 p-4 rounded">{result}</div>}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// VULNERABLE API ROUTE:
export async function POST(req) {
  // No CSRF token validation!
  const { amount } = await req.json()
  // Process transfer...
  return Response.json({ 
    message: 'Transferred' 
  })
}

// Attack scenario:
// Attacker creates malicious site:
<form action="https://bank.com/transfer" 
      method="POST">
  <input name="amount" value="1000" />
  <input name="to" value="attacker" />
</form>
<script>
  document.forms[0].submit()
</script>`}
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
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white"
                placeholder="Transfer amount..."
              />
              <button
                onClick={handleSecureTransfer}
                className="mt-2 w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded"
              >
                Transfer Money (Secure)
              </button>
            </div>
            {result && <div className="bg-gray-800 p-4 rounded">{result}</div>}
            <div className="mt-4 text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// SECURE API ROUTE:
export async function POST(req) {
  // 1. Validate CSRF token
  const token = req.headers.get('X-CSRF-Token')
  if (!validateToken(token)) {
    return Response.json(
      { error: 'Invalid token' },
      { status: 403 }
    )
  }
  
  // 2. Check origin/referer
  const origin = req.headers.get('origin')
  if (!isAllowedOrigin(origin)) {
    return Response.json(
      { error: 'Invalid origin' },
      { status: 403 }
    )
  }
  
  // 3. Use SameSite cookies
  // cookies().set('session', value, {
  //   sameSite: 'strict'
  // })
  
  const { amount } = await req.json()
  // Process transfer...
}`}
              </code>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">CSRF Attack Vectors</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Form Submission:</strong> Attacker creates form that
              auto-submits to target site
            </li>
            <li>
              <strong>Image Tags:</strong> Using img src to trigger GET requests
            </li>
            <li>
              <strong>AJAX Requests:</strong> JavaScript making requests to
              target site
            </li>
            <li>
              <strong>Hidden Iframes:</strong> Loading target site in invisible
              iframe
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Use anti-CSRF tokens (synchronizer token pattern)</li>
            <li>✓ Set SameSite cookie attribute (Strict or Lax)</li>
            <li>✓ Validate origin and referer headers</li>
            <li>✓ Use custom request headers for AJAX</li>
            <li>✓ Require re-authentication for sensitive actions</li>
            <li>✓ Implement double-submit cookie pattern</li>
            <li>✓ Use framework built-in CSRF protection</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
