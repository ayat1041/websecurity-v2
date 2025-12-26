import Link from "next/link";

const vulnerabilities = [
  { name: "Cross-Site Scripting (XSS)", path: "/xss", icon: "🔓" },
  { name: "Plain Text Password", path: "/plain-text-password", icon: "🔑" },
  { name: "Cross-Site Request Forgery (CSRF)", path: "/csrf", icon: "🎭" },
  { name: "Session Hijacking", path: "/session-hijacking", icon: "🕵️" },
  { name: "Man in the Middle Attack", path: "/mitm", icon: "👤" },
  { name: "Privilege Escalation", path: "/privilege-escalation", icon: "⬆️" },
  { name: "SQL Injection", path: "/sql-injection", icon: "💉" },
  { name: "Stored Queries", path: "/stored-queries", icon: "💾" },
  { name: "Parameter Injection", path: "/parameter-injection", icon: "🎯" },
  { name: "Command Injection", path: "/command-injection", icon: "⚡" },
  { name: "File Upload Vulnerabilities", path: "/file-upload", icon: "📁" },
  { name: "Remote Code Execution", path: "/rce", icon: "🚀" },
  { name: "Mobile API Exposure", path: "/api-exposure", icon: "📱" },
  { name: "Clickjacking", path: "/clickjacking", icon: "🖱️" },
  { name: "postMessage", path: "/postmessage", icon: "📮" },
  { name: "Tabnabbing", path: "/tabnabbing", icon: "🔗" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Web Security Workshop
          </h1>
          <p className="text-xl text-gray-300">
            Learn about common web vulnerabilities and their defense mechanisms
          </p>
          <div className="mt-6 inline-block bg-yellow-500/10 border border-yellow-500/30 rounded-lg px-6 py-3">
            <p className="text-yellow-400 text-sm">
              ⚠️ These examples demonstrate <strong>vulnerable code</strong> for
              educational purposes only
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {vulnerabilities.map((vuln, index) => (
            <Link
              key={vuln.path}
              href={vuln.path}
              className="group relative bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 hover:bg-gray-800 hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{vuln.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-lg font-semibold text-white group-hover:text-red-400 transition-colors">
                      {vuln.name}
                    </h2>
                    <span className="text-gray-500 text-sm">#{index + 1}</span>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Click to see vulnerable code and secure implementation
                  </p>
                </div>
              </div>
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <svg
                  className="w-5 h-5 text-red-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-gray-800/50 border border-gray-700 rounded-xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold mb-4">Workshop Instructions</h3>
            <ul className="text-left text-gray-300 space-y-2">
              <li>• Each page demonstrates a specific vulnerability</li>
              <li>• Vulnerable code is clearly marked with comments</li>
              <li>• Secure solutions are commented in the code</li>
              <li>
                • Try to exploit the vulnerabilities safely in your local
                environment
              </li>
              <li>• Compare vulnerable vs secure implementations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
