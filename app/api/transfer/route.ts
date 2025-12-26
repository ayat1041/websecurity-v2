import { NextRequest, NextResponse } from 'next/server'

// VULNERABLE: No CSRF protection
export async function POST(request: NextRequest) {
    try {
        const { amount } = await request.json()

        // Simulate transfer logic
        // In real app, this would interact with database

        return NextResponse.json({
            message: `Vulnerable transfer of $${amount} completed`,
            warning: 'This endpoint has no CSRF protection!'
        })
    } catch (error) {
        return NextResponse.json(
            { error: 'Transfer failed' },
            { status: 500 }
        )
    }
}

/* 
VULNERABILITY EXPLANATION:
This endpoint accepts POST requests without validating CSRF tokens.
An attacker can create a malicious website that triggers this endpoint:

<form action="http://yoursite.com/api/transfer" method="POST">
  <input type="hidden" name="amount" value="1000" />
  <input type="hidden" name="to" value="attacker-account" />
</form>
<script>document.forms[0].submit()</script>

When a logged-in user visits the malicious site, the form auto-submits
and transfers money without the user's knowledge.

SECURE SOLUTION: See /api/secure-transfer/route.ts
*/
