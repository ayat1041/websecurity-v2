"use client";

import Link from "next/link";

export default function ClickjackingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <Link
        href="/"
        className="inline-block mb-6 text-blue-400 hover:text-blue-300"
      >
        ← Back to Home
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Clickjacking</h1>
        <p className="text-gray-300 mb-8">
          Clickjacking tricks users into clicking on hidden elements on a page.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Page
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-gray-400 mb-2">No frame protection:</p>
              <code className="text-xs block text-red-400">
                {"<!-- Page can be embedded in iframe -->"}
              </code>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">Attack scenario:</p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// ATTACKER'S MALICIOUS PAGE:
<style>
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.00001;
    z-index: 9999;
  }
  #fake-button {
    position: absolute;
    top: 200px;
    left: 200px;
  }
</style>

<iframe src="https://bank.com/transfer">
</iframe>

<button id="fake-button">
  Click to win $1000!
</button>

<!-- User thinks they're clicking the button,
     but actually clicking on hidden iframe -->

// Real-world attacks:
// 1. Delete account
// 2. Transfer money
// 3. Change password
// 4. Grant permissions
// 5. Like/share social media posts`}
              </code>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Protected Page
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-green-400">✓ X-Frame-Options set</p>
              <p className="text-sm text-green-400">✓ CSP frame-ancestors</p>
              <p className="text-sm text-green-400">
                ✓ JavaScript frame-busting
              </p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. X-FRAME-OPTIONS HEADER
// In Next.js next.config.js:
module.exports = {
  async headers() {
    return [{
      source: '/:path*',
      headers: [{
        key: 'X-Frame-Options',
        value: 'DENY' // or 'SAMEORIGIN'
      }]
    }]
  }
}

// 2. CONTENT SECURITY POLICY
headers: [{
  key: 'Content-Security-Policy',
  value: "frame-ancestors 'none'"
}]

// 3. JAVASCRIPT FRAME-BUSTING
if (window.top !== window.self) {
  window.top.location = window.self.location
}

// More robust version:
<style>html { display: none; }</style>
<script>
  if (self === top) {
    document.documentElement.style.display = 'block'
  } else {
    top.location = self.location
  }
</script>

// 4. REQUIRE USER INTERACTION
// Add confirmation for sensitive actions
const confirmed = await showConfirmation()
if (!confirmed) return

// 5. SAME-SITE COOKIES
Set-Cookie: session=abc; SameSite=Strict`}
              </code>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Clickjacking Variations</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Likejacking:</strong> Trick users into liking social media
              posts
            </li>
            <li>
              <strong>Cursorjacking:</strong> Move cursor to different position
            </li>
            <li>
              <strong>Drag-and-drop:</strong> Trick users into dragging
              sensitive data
            </li>
            <li>
              <strong>Touch/tap-jacking:</strong> Mobile variation
            </li>
            <li>
              <strong>Double clickjacking:</strong> Two overlapping iframes
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Set X-Frame-Options: DENY or SAMEORIGIN</li>
            <li>✓ Use CSP frame-ancestors directive</li>
            <li>✓ Implement JavaScript frame-busting</li>
            <li>✓ Require confirmation for sensitive actions</li>
            <li>✓ Use CSRF tokens</li>
            <li>✓ Implement visual indicators for iframes</li>
            <li>✓ Regular security testing</li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">
            X-Frame-Options Values
          </h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>DENY:</strong> Cannot be embedded in any frame
            </li>
            <li>
              <strong>SAMEORIGIN:</strong> Can only be embedded by same origin
            </li>
            <li>
              <strong>ALLOW-FROM uri:</strong> Can be embedded by specified URI
              (deprecated)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
