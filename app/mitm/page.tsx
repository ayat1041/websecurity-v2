"use client";

import Link from "next/link";

export default function MITMPage() {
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
          Man in the Middle (MITM) Attack
        </h1>
        <p className="text-gray-300 mb-8">
          MITM attacks occur when an attacker intercepts communication between
          two parties.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Vulnerable Version */}
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Communication
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-gray-400 mb-2">HTTP Request:</p>
              <code className="text-xs block">
                POST http://example.com/login
                <br />
                Content-Type: application/json
                <br />
                <br />
                {"{"}"username":"admin","password":"secret123"{"}"}
              </code>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">Attack scenarios:</p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. Unencrypted HTTP
// Attacker can read all data in transit

// 2. Weak TLS/SSL
// Old protocols (SSL 2.0, 3.0, TLS 1.0)
// can be decrypted

// 3. Certificate Issues
// Self-signed certificates
// Expired certificates
// Certificate not validated

// 4. ARP Spoofing
// Attacker redirects network traffic

// 5. DNS Spoofing
// Redirect to malicious server

// 6. WiFi Eavesdropping
// Unsecured public WiFi networks`}
              </code>
            </div>
          </div>

          {/* Secure Version */}
          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Communication
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-gray-400 mb-2">HTTPS Request:</p>
              <code className="text-xs block text-green-400">
                POST https://example.com/login
                <br />
                🔒 Encrypted with TLS 1.3
                <br />
                🔒 Certificate verified
                <br />
                🔒 Data encrypted in transit
              </code>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. Use HTTPS Everywhere
// Force HTTPS redirection:
if (req.protocol !== 'https') {
  res.redirect(\`https://\${req.hostname}\${req.url}\`)
}

// 2. HSTS Header
res.setHeader(
  'Strict-Transport-Security',
  'max-age=31536000; includeSubDomains'
)

// 3. Certificate Pinning (Mobile)
const validCertificates = [
  'sha256/AAAAAAAAAA...',
  'sha256/BBBBBBBBBB...'
]

// 4. Use Modern TLS
// Minimum TLS 1.2 or 1.3
// Disable SSLv2, SSLv3, TLS 1.0, 1.1

// 5. Validate Certificates
if (!cert.valid || cert.expired) {
  throw new Error('Invalid certificate')
}

// 6. Use VPN
// Encrypt all network traffic

// 7. Next.js Security Headers
// In next.config.js:
headers: [{
  key: 'Strict-Transport-Security',
  value: 'max-age=63072000; includeSubDomains'
}]`}
              </code>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">MITM Attack Techniques</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>ARP Spoofing:</strong> Poisoning ARP cache to redirect
              traffic
            </li>
            <li>
              <strong>DNS Spoofing:</strong> Manipulating DNS responses
            </li>
            <li>
              <strong>Session Hijacking:</strong> Stealing session tokens
            </li>
            <li>
              <strong>SSL Stripping:</strong> Downgrading HTTPS to HTTP
            </li>
            <li>
              <strong>WiFi Eavesdropping:</strong> Monitoring public WiFi
              traffic
            </li>
            <li>
              <strong>Email Hijacking:</strong> Intercepting email
              communications
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Always use HTTPS with valid SSL/TLS certificates</li>
            <li>✓ Implement HSTS (HTTP Strict Transport Security)</li>
            <li>✓ Use certificate pinning for mobile apps</li>
            <li>✓ Enable modern TLS versions (1.2+)</li>
            <li>✓ Validate SSL certificates properly</li>
            <li>✓ Use VPN on public WiFi networks</li>
            <li>✓ Implement mutual TLS (mTLS) for API communication</li>
            <li>✓ Monitor for SSL/TLS downgrade attacks</li>
            <li>✓ Use end-to-end encryption for sensitive data</li>
            <li>✓ Educate users about public WiFi risks</li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Security Headers</h3>
          <div className="bg-gray-800 p-4 rounded">
            <code className="text-xs whitespace-pre-wrap">
              {`Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
Content-Security-Policy: default-src https:
X-Frame-Options: DENY
X-Content-Type-Options: nosniff`}
            </code>
          </div>
        </div>
      </div>
    </div>
  );
}
