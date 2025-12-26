import { NextRequest, NextResponse } from 'next/server'

// VULNERABLE: String concatenation in SQL query
export async function POST(request: NextRequest) {
    try {
        const { username, password } = await request.json()

        // VULNERABLE: Direct string interpolation
        const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`

        // Mock database response
        // In real scenario, this would execute the SQL query
        // const result = await db.query(query)

        // Simulate SQL injection success
        if (username.includes("'") || username.includes('--')) {
            return NextResponse.json({
                success: true,
                message: 'SQL Injection successful!',
                warning: 'Attacker bypassed authentication',
                query: query,
                user: {
                    id: 1,
                    username: 'admin',
                    email: 'admin@example.com',
                    role: 'administrator'
                }
            })
        }

        return NextResponse.json({
            success: false,
            message: 'Invalid credentials',
            query: query
        })
    } catch (error) {
        return NextResponse.json(
            { error: 'Login failed' },
            { status: 500 }
        )
    }
}

/*
VULNERABILITY EXAMPLES:

1. Authentication Bypass:
   username: admin' OR '1'='1
   password: anything
   Query becomes: SELECT * FROM users WHERE username = 'admin' OR '1'='1' AND password = 'anything'

2. Comment out rest of query:
   username: admin' --
   password: anything
   Query becomes: SELECT * FROM users WHERE username = 'admin' -- ' AND password = 'anything'

3. Union-based attack:
   username: ' UNION SELECT * FROM credit_cards --
   Query becomes: SELECT * FROM users WHERE username = '' UNION SELECT * FROM credit_cards -- ' AND password = ''

4. Stacked queries:
   username: admin'; DROP TABLE users; --
   Query becomes: SELECT * FROM users WHERE username = 'admin'; DROP TABLE users; -- ' AND password = ''

5. Extracting data:
   username: ' OR 1=1 UNION SELECT null, username, password FROM users --

SECURE SOLUTION: See /api/secure-login/route.ts
*/
