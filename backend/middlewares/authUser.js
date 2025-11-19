import jwt from 'jsonwebtoken'

// User authentication middleware

const authUser=async (req, res, next) => {
    try {
        const {token}= req.headers
        // const Token = req.headers.token || req.headers.Token;

        if (!token) {
            return res.json({ success: false, message: "Not Authorized login again" })
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET)
        if (!req.body) req.body = {}
        req.body.userId = token_decode.id

        next()
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }
}

export default authUser