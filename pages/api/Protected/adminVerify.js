import connectDb from "@/middleware/mongoose"
import jsonwebtoken from "jsonwebtoken"
  
const handler = async (req, res) => {
    if (req.body.adminPassword) {
        if (req.body.adminPassword == process.env.ADMIN_PASSWORD) {

            let token = jsonwebtoken.sign({ mobile: process.env.ADMIN_MOBILE, password: process.env.ADMIN_PASSWORD }, process.env.JWT_SECRET, { expiresIn: "7d" });

            res.status(200).json({ success: true, token })
        } else {
            res.status(200).json({ success: false })
        }

    } else {
        try {
            const token = req.body.data
            const data = jsonwebtoken.verify(token, process.env.JWT_SECRET)

            if (data.password == process.env.ADMIN_PASSWORD) {
                res.status(200).json({ success: true })
            }
            else {
                res.status(200).json({ success: false })
            }
        } catch (error) {
            res.status(500).json({error: error})
        }
    }
}


export default connectDb(handler);