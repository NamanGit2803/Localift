import connectDb from "@/middleware/mongoose"
import User from "@/models/User"
import jsonwebtoken from "jsonwebtoken"

const handler = async (req, res) => {


    try {
        const token = req.body.data
        const data = jsonwebtoken.verify(token, process.env.JWT_SECRET)

        if (data.password == process.env.ADMIN_PASSWORD) {
            let users = await User.find({})
            res.status(200).json({ success: true, users })
        }
        else {
            res.status(401).json({ error: true, message: 'Unauthorized Person' })
        }


    } catch (error) {
        res.status(500).json({ error: error })
    }


}


export default connectDb(handler);
