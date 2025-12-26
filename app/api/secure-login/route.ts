import { NextRequest, NextResponse } from 'next/server'

// SECURE: Using parameterized queries
export async function POST(request: NextRequest) {
    try {
        const { username, password } = await request.json()

        // SECURE: Input validation
        const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/
        if (!usernameRegex.test(username)) {
            return NextResponse.json({
                success: false,
                message: 'Invalid username format'
            }, { status: 400 })
        }

        // SECURE: Parameterized query (prevents SQL injection)
        // const query = 'SELECT * FROM users WHERE username = ? AND password = ?'
        // const result = await db.query(query, [username, password])

        // OR using ORM (Prisma example):
        // const user = await prisma.user.findFirst({
        //   where: {
        //     username: username,
        //     password: hashPassword(password) // Should be hashed!
        //   }
        // })

        // Mock secure response
        if (username === 'admin' && password === 'securepassword123') {
            return NextResponse.json({
                success: true,
                message: 'Login successful',
                user: {
                    id: 1,
                    username: 'admin',
                    email: 'admin@example.com'
                }
            })
        }

        return NextResponse.json({
            success: false,
            message: 'Invalid credentials'
        }, { status: 401 })
    } catch (error) {
        // Don't expose error details to client
        return NextResponse.json(
            { success: false, message: 'Login failed' },
            { status: 500 }
        )
    }
}

/*
SECURE SQL INJECTION PREVENTION:

1. PARAMETERIZED QUERIES (Most Important):
   // Node.js with mysql2:
   const [rows] = await connection.execute(
     'SELECT * FROM users WHERE username = ? AND password = ?',
     [username, password]
   )
   
   // PostgreSQL with pg:
   const result = await client.query(
     'SELECT * FROM users WHERE username = $1 AND password = $2',
     [username, password]
   )

2. ORM/QUERY BUILDERS:
   // Prisma:
   const user = await prisma.user.findFirst({
     where: { username, password }
   })
   
   // Sequelize:
   const user = await User.findOne({
     where: { username, password }
   })
   
   // TypeORM:
   const user = await userRepository.findOne({
     where: { username, password }
   })

3. INPUT VALIDATION:
   const isValid = /^[a-zA-Z0-9_]+$/.test(username)
   if (!isValid) throw new Error('Invalid input')

4. STORED PROCEDURES:
   CALL sp_authenticate_user(?, ?)

5. ESCAPE FUNCTIONS (Last Resort):
   const escaped = mysql.escape(username)
   // Still use parameterized queries when possible!

6. LEAST PRIVILEGE:
   - Database user should only have necessary permissions
   - Don't use 'root' or 'admin' for application database access

7. ERROR HANDLING:
   - Never display detailed SQL errors to users
   - Log errors securely server-side
   - Return generic error messages

8. ADDITIONAL SECURITY:
   - Hash passwords (bcrypt, argon2)
   - Implement rate limiting
   - Use prepared statements
   - Regular security audits
   - Keep database software updated
*/
