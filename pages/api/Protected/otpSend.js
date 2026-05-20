import Order from "@/models/Order"
import connectDb from "@/middleware/mongoose"
import jsonwebtoken from "jsonwebtoken"

const handler = async (req, res) => {

    res.status(200).json({success: true})
}


export default connectDb(handler);