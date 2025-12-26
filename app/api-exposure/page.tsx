"use client";

import Link from "next/link";

export default function APIExposurePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8">
      <Link
        href="/"
        className="inline-block mb-6 text-blue-400 hover:text-blue-300"
      >
        ← Back to Home
      </Link>

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Mobile API Exposure</h1>
        <p className="text-gray-300 mb-8">
          Exposing sensitive API endpoints or data through mobile applications.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable API
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-gray-400 mb-2">
                Exposed in mobile app:
              </p>
              <code className="text-xs block text-red-400">
                API_KEY = "sk_live_abc123xyz"
                <br />
                API_SECRET = "secret_key_456"
                <br />
                DATABASE_URL = "mongo://user:pass@host"
              </code>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">
                Why it's vulnerable:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// VULNERABLE CODE:
// Hardcoded in mobile app
const API_KEY = 'sk_live_abc123'

fetch('https://api.example.com/data', {
  headers: {
    'Authorization': 'Bearer ' + API_KEY
  }
})

// Risks:
// 1. Reverse engineering mobile app
// 2. API keys in source code
// 3. Unencrypted API traffic
// 4. No rate limiting
// 5. Excessive data exposure
// 6. No authentication required

// Attack scenario:
// 1. Decompile APK/IPA
// 2. Extract API keys
// 3. Access API directly
// 4. Scrape all data
// 5. Abuse rate limits`}
              </code>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure API
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-green-400">✓ OAuth 2.0 / JWT</p>
              <p className="text-sm text-green-400">✓ Certificate pinning</p>
              <p className="text-sm text-green-400">✓ Rate limiting</p>
              <p className="text-sm text-green-400">✓ Data minimization</p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. USER AUTHENTICATION
// No hardcoded keys!
const token = await authenticate(
  username, 
  password
)

fetch('/api/data', {
  headers: {
    'Authorization': \`Bearer \${token}\`
  }
})

// 2. CERTIFICATE PINNING
const pins = [
  'sha256/AAAAAAA...',
  'sha256/BBBBBBB...'
]

// 3. API GATEWAY
// - Rate limiting
// - Authentication
// - Request validation
// - Response filtering

// 4. BACKEND FOR FRONTEND (BFF)
// Mobile app → BFF → Backend APIs
// BFF holds sensitive credentials

// 5. MINIMIZE DATA EXPOSURE
// Only return needed fields
{
  id: user.id,
  name: user.name
  // Don't expose: email, phone, etc.
}

// 6. OBFUSCATION
// Use ProGuard (Android), Swift obfuscation
// Not security, but adds difficulty`}
              </code>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">API Exposure Risks</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Hardcoded Secrets:</strong> API keys in source code
            </li>
            <li>
              <strong>Excessive Data:</strong> Returning more data than needed
            </li>
            <li>
              <strong>No Authentication:</strong> Public API endpoints
            </li>
            <li>
              <strong>Weak Authentication:</strong> Basic auth over HTTP
            </li>
            <li>
              <strong>No Rate Limiting:</strong> API abuse and scraping
            </li>
            <li>
              <strong>Insecure Storage:</strong> Credentials in
              SharedPreferences
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Never hardcode API keys or secrets</li>
            <li>✓ Use OAuth 2.0 or JWT for authentication</li>
            <li>✓ Implement certificate pinning</li>
            <li>✓ Use HTTPS everywhere</li>
            <li>✓ Implement rate limiting</li>
            <li>✓ Minimize data exposure</li>
            <li>✓ Use API gateway</li>
            <li>✓ Implement Backend for Frontend pattern</li>
            <li>✓ Encrypt sensitive data at rest</li>
            <li>✓ Regular security audits</li>
            <li>✓ Monitor API usage</li>
            <li>✓ Use secure keychain/keystore</li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Mobile Security Tools</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              • <strong>ProGuard:</strong> Android code obfuscation
            </li>
            <li>
              • <strong>SSL Pinning:</strong> Certificate validation
            </li>
            <li>
              • <strong>Keychain/Keystore:</strong> Secure credential storage
            </li>
            <li>
              • <strong>Charles Proxy:</strong> Testing tool (also attack tool!)
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
