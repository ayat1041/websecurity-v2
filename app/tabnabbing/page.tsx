"use client";

import Link from "next/link";

export default function TabnabbingPage() {
  const handleVulnerableLink = () => {
    // VULNERABLE: Opens link without rel="noopener noreferrer"
    window.open("https://example.com", "_blank");
  };

  const handleSecureLink = () => {
    // SECURE: Opens link with noopener
    const newWindow = window.open(
      "https://example.com",
      "_blank",
      "noopener,noreferrer"
    );
    if (newWindow) newWindow.opener = null;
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
        <h1 className="text-4xl font-bold mb-4">Tabnabbing</h1>
        <p className="text-gray-300 mb-8">
          Tabnabbing allows opened pages to manipulate the original page via
          window.opener.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Link
            </h2>
            <div className="mb-4">
              <a
                href="https://example.com"
                target="_blank"
                className="block w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-center"
              >
                Open Link (Vulnerable)
              </a>
              <p className="text-xs text-gray-400 mt-2">
                Missing: rel="noopener noreferrer"
              </p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-red-400 mb-2">Attack scenario:</p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// VULNERABLE CODE:
<a href="https://evil-site.com" 
   target="_blank">
  Click here!
</a>

// ATTACKER'S PAGE (evil-site.com):
if (window.opener) {
  // Can redirect original page!
  window.opener.location = 
    'https://fake-bank.com/login'
}

// Attack flow:
// 1. User on legitimate-bank.com
// 2. Clicks link that opens in new tab
// 3. User switches back to original tab
// 4. Attacker redirected original tab to 
//    fake-bank.com that looks identical
// 5. User enters credentials thinking
//    they're on legitimate site
// 6. Credentials stolen!

// window.opener allows:
window.opener.location = 'https://phishing.com'
window.opener.location.href = '...'
window.opener.postMessage(...)
// Access to opener's DOM if same-origin`}
              </code>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Link
            </h2>
            <div className="mb-4">
              <a
                href="https://example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-center"
              >
                Open Link (Secure)
              </a>
              <p className="text-xs text-green-400 mt-2">
                ✓ rel="noopener noreferrer"
              </p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// 1. USE REL ATTRIBUTE:
<a href="https://external-site.com"
   target="_blank"
   rel="noopener noreferrer">
  External Link
</a>

// noopener: Prevents window.opener access
// noreferrer: Doesn't send Referer header

// 2. JAVASCRIPT window.open():
const newWindow = window.open(
  url,
  '_blank',
  'noopener,noreferrer'
)
if (newWindow) {
  newWindow.opener = null
}

// 3. NEXT.JS LINK COMPONENT:
import Link from 'next/link'

<Link 
  href="https://external.com"
  target="_blank"
  rel="noopener noreferrer"
>
  External Link
</Link>

// 4. CONTENT SECURITY POLICY:
// Won't prevent tabnabbing but adds
// defense in depth

// 5. USER EDUCATION:
// Train users to:
// - Check URL bar
// - Verify SSL certificate
// - Be wary of unexpected logouts`}
              </code>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Tabnabbing Attack Vectors</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Reverse Tabnabbing:</strong> Child page manipulates parent
            </li>
            <li>
              <strong>Phishing:</strong> Redirecting to fake login page
            </li>
            <li>
              <strong>Session Hijacking:</strong> Stealing session via
              redirected page
            </li>
            <li>
              <strong>Information Disclosure:</strong> Reading opener page data
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Always use rel="noopener noreferrer" for external links</li>
            <li>✓ Set window.opener = null when using window.open()</li>
            <li>✓ Use noopener in window.open() features parameter</li>
            <li>✓ Validate URLs before opening</li>
            <li>✓ Implement CSP headers</li>
            <li>✓ Educate users about phishing</li>
            <li>✓ Use linters to catch missing rel attributes</li>
            <li>✓ Consider using _self instead of _blank when appropriate</li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Browser Support</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              • <strong>Modern browsers:</strong> Apply noopener by default to
              target="_blank"
            </li>
            <li>
              • <strong>Older browsers:</strong> Still need explicit
              rel="noopener"
            </li>
            <li>
              • <strong>Best practice:</strong> Always include it for
              compatibility
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">
            What Each Attribute Does
          </h3>
          <div className="bg-gray-800 p-4 rounded space-y-2">
            <p className="text-sm">
              <strong className="text-green-400">rel="noopener":</strong>{" "}
              Prevents window.opener access
            </p>
            <p className="text-sm">
              <strong className="text-green-400">rel="noreferrer":</strong>{" "}
              Doesn't send Referer header (also implies noopener)
            </p>
            <p className="text-sm">
              <strong className="text-blue-400">target="_blank":</strong> Opens
              in new tab/window
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
