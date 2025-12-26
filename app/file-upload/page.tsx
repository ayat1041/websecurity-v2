"use client";

import { useState } from "react";
import Link from "next/link";

export default function FileUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFile(e.target.files[0]);
    }
  };

  const handleVulnerableUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });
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
        <h1 className="text-4xl font-bold mb-4">File Upload Vulnerabilities</h1>
        <p className="text-gray-300 mb-8">
          Insecure file uploads can lead to remote code execution and other
          attacks.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-red-400">
              ❌ Vulnerable Code
            </h2>
            <div className="mb-4">
              <input
                type="file"
                onChange={handleFileChange}
                className="w-full p-2 bg-gray-800 border border-gray-700 rounded text-white mb-2"
              />
              <button
                onClick={handleVulnerableUpload}
                className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded"
              >
                Upload File (Vulnerable)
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
const file = req.file
const filename = file.originalname

// No validation!
fs.writeFileSync(
  \`./uploads/\${filename}\`,
  file.buffer
)

// Risks:
// 1. Upload shell.php → RCE
// 2. Upload malware.exe
// 3. Path traversal: ../../etc/passwd
// 4. XXE in XML files
// 5. Zip bombs (DOS)
// 6. XSS in SVG files:
<svg onload="alert('XSS')"></svg>`}
              </code>
            </div>
          </div>

          <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-4 text-green-400">
              ✅ Secure Code
            </h2>
            <div className="bg-gray-800 p-4 rounded mb-4">
              <p className="text-sm text-green-400">✓ File type validation</p>
              <p className="text-sm text-green-400">✓ Size limits</p>
              <p className="text-sm text-green-400">✓ Filename sanitization</p>
              <p className="text-sm text-green-400">✓ Virus scanning</p>
            </div>
            <div className="text-sm text-gray-400">
              <p className="font-bold text-green-400 mb-2">
                Defense mechanisms:
              </p>
              <code className="text-xs block bg-gray-800 p-2 rounded whitespace-pre-wrap">
                {`// SECURE FILE UPLOAD:
import { randomUUID } from 'crypto'
import path from 'path'

// 1. VALIDATE FILE TYPE:
const allowedTypes = [
  'image/jpeg',
  'image/png',
  'image/gif'
]
if (!allowedTypes.includes(file.mimetype)) {
  throw new Error('File type not allowed')
}

// 2. CHECK MAGIC BYTES:
const buffer = file.buffer
const isJPEG = buffer[0] === 0xFF && 
               buffer[1] === 0xD8
if (!isJPEG) throw new Error('Invalid JPEG')

// 3. SIZE LIMIT:
const MAX_SIZE = 5 * 1024 * 1024 // 5MB
if (file.size > MAX_SIZE) {
  throw new Error('File too large')
}

// 4. SANITIZE FILENAME:
const ext = path.extname(file.originalname)
const safeFilename = \`\${randomUUID()}\${ext}\`

// 5. STORE OUTSIDE WEB ROOT:
const uploadPath = '/var/uploads/' + safeFilename

// 6. VIRUS SCAN:
await scanForViruses(file)

// 7. REMOVE METADATA:
await stripExifData(file)`}
              </code>
            </div>
          </div>
        </div>

        <div className="mt-8 bg-gray-800/50 border border-gray-700 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">File Upload Attack Types</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <strong>Remote Code Execution:</strong> Upload PHP/JSP web shells
            </li>
            <li>
              <strong>Stored XSS:</strong> SVG files with embedded scripts
            </li>
            <li>
              <strong>Path Traversal:</strong> Filename: ../../etc/passwd
            </li>
            <li>
              <strong>DoS:</strong> Zip bombs, large files
            </li>
            <li>
              <strong>Malware:</strong> Viruses, trojans, ransomware
            </li>
            <li>
              <strong>XXE:</strong> XML External Entity in SVG/XML files
            </li>
          </ul>

          <h3 className="text-xl font-bold mb-4 mt-6">Best Practices</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Validate file type (MIME and magic bytes)</li>
            <li>✓ Enforce file size limits</li>
            <li>✓ Sanitize filenames (use random names)</li>
            <li>✓ Store files outside web root</li>
            <li>✓ Scan for viruses/malware</li>
            <li>✓ Remove EXIF/metadata</li>
            <li>✓ Use content delivery network (CDN)</li>
            <li>✓ Implement rate limiting</li>
            <li>✓ Use separate domain for uploads</li>
            <li>✓ Set proper file permissions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
