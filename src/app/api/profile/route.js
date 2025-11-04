import jwt from 'jsonwebtoken'
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret'
export async function GET(req)
{
    const authHeader = req.headers.get('Authorization')
    if(!authHeader || !authHeader.startsWith('Bearer '))
    {
        return Response.json({ message: "Unauthorized" }, { status: 401 })
    }
    const token = authHeader.split(' ')[1]
    try {
        const decoded = jwt.verify(token, JWT_SECRET)
        return Response.json({ message: "Profile accessed successfully", user: decoded })
    } catch (error) {
        return Response.json({ message: "Invalid token" }, { status: 401 })
    }
}
