import UserAddress from "@/models/UserAddress"
import connectDb from "@/middleware/mongoose"
import jsonwebtoken from "jsonwebtoken"

const handler = async (req, res) => {

    const token = req.body.data.token
    const data = jsonwebtoken.verify(token, process.env.JWT_SECRET);

    if (req.method == 'POST') {

        try {
            let address = new UserAddress({
                name: req.body.data.name,
                addressType: req.body.data.addressType,
                buildingDetail: req.body.data.buildingName,
                floor: req.body.data.floor,
                nearbyLandmark: req.body.data.nearbyLand,
                area: req.body.data.area,
                mobile: req.body.data.mobile,
                userMobile: data.mobile,
            })

            await address.save();
            res.status(200).json({ success: true })
        } catch (error) {
            console.log(error)
            res.status(400).json({ error: error.message })
        }
    } else {
        try {
            let address = await UserAddress.find({ userMobile: data.mobile })
            console.log(address)
            res.status(200).json({ success: true, address })
        } catch (error) {
            console.log(error)
            res.status(400).json({ error: error.message })
        }
    }

}


export default connectDb(handler);