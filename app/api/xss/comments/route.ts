import { NextRequest, NextResponse } from "next/server";

// In-memory storage (in production, use a database)
let comments: Array<{
    text: string;
    vulnerable: boolean;
    timestamp: string;
}> = [
        {
            text: "This is a normal comment",
            vulnerable: false,
            timestamp: new Date().toISOString(),
        },
    ];

export async function GET() {
    return NextResponse.json({
        comments: comments.slice(-20), // Last 20 comments
    });
}

export async function POST(request: NextRequest) {
    try {
        const { comment, vulnerable } = await request.json();

        if (!comment || typeof comment !== "string") {
            return NextResponse.json(
                { error: "Invalid comment" },
                { status: 400 }
            );
        }

        let processedComment = comment;

        // SECURE: Sanitize if not vulnerable demo
        if (!vulnerable) {
            // Basic sanitization (in production, use DOMPurify)
            processedComment = comment
                .replace(/</g, "&lt;")
                .replace(/>/g, "&gt;")
                .replace(/"/g, "&quot;")
                .replace(/'/g, "&#x27;")
                .replace(/\//g, "&#x2F;");
        }

        comments.push({
            text: processedComment,
            vulnerable: vulnerable || false,
            timestamp: new Date().toISOString(),
        });

        // Keep only last 50 comments
        if (comments.length > 50) {
            comments = comments.slice(-50);
        }

        return NextResponse.json({
            success: true,
            comment: {
                text: processedComment,
                vulnerable: vulnerable || false,
            },
        });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to post comment" },
            { status: 500 }
        );
    }
}

export async function DELETE() {
    // Clear all comments (for workshop reset)
    comments = [];
    return NextResponse.json({ success: true });
}

/*
STORED XSS DEMONSTRATION:

VULNERABLE ENDPOINT (vulnerable=true):
- Stores user input without sanitization
- Returns raw HTML in response
- Vulnerable payload: <script>alert('Stored XSS')</script>

SECURE ENDPOINT (vulnerable=false):
- Sanitizes input before storing
- Encodes special characters
- Safe from XSS attacks

Attack demonstration:
1. Post comment with: <img src=x onerror=alert(document.cookie)>
2. Comment is stored in "database"
3. Every user who loads comments executes the script
4. Attacker can steal cookies, session tokens, etc.

Prevention:
- Sanitize input server-side (DOMPurify, validator.js)
- Encode output when displaying
- Use Content Security Policy headers
- HttpOnly cookies to prevent cookie theft
- Regular security audits
*/
