import User from "@/models/User"
import connectDb from "@/middleware/mongoose"
const jwt = require('jsonwebtoken');

const handler = async (req, res) => {

    if (req.method == 'POST') {

        let user = await User.findOne({ "mobile": req.body.phone })

        // signin 
        if (user) {
            // save user name 
            if (req.body.name) {
                try {
                    let token = jwt.sign({ mobile: req.body.phone }, process.env.JWT_SECRET, { expiresIn: "7d" });
                    await User.findOneAndUpdate({ "mobile": req.body.phone }, { name: req.body.name })

                    res.status(200).json({ success: true, userType: user.userType, token })
                } catch (error) {
                    res.status(500).json({ error: error })
                }
            } else {
                if (req.body.otp == req.body.enterOtp) {
                    // token generate 
                    // for user
                    if (user.userType == 'user') {
                        let token = jwt.sign({ mobile: user.mobile }, process.env.JWT_SECRET, { expiresIn: "7d" });

                        res.status(200).json({ success: true, token, userType: user.userType })

                    } else {     // for admin
                        res.status(200).json({ success: true, userType: user.userType })
                    }
                }
                else {
                    res.status(200).json({ success: false, error: "Invalid credentials" })
                }
            }
        }
        // sign up 
        else {
            // for admin signup 
            if (req.body.phone == process.env.ADMIN_MOBILE) {
                if (req.body.otp == req.body.enterOtp) {
                    let u = new User({ mobile: req.body.phone, userType: 'admin' })
                    await u.save()

                    res.status(200).json({ success: true, userType: 'admin' })
                }
                else {
                    res.status(200).json({ success: false, error: "Invalid credentials" })
                }

                // for user signup 
            } else {
                if (req.body.otp == req.body.enterOtp) {
                    let u = new User({ mobile: req.body.phone })

                    await u.save()

                    res.status(200).json({ success: true, userType: 'user', message: 'new user' })
                }
                else {
                    res.status(200).json({ success: false, error: "Invalid credentials" })
                }

            }
        }
    }
    else {
        res.status(400).json({ success: false, error: "This method is not allowed" })
    }
}

export default connectDb(handler);