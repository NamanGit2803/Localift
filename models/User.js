const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {type: String},
    mobile: {type: String, required: true, unique: true},
    userType: {type: String, default: 'user'}
        
}, {timestamps:true});

mongoose.models = {}
export default mongoose.model("User", UserSchema);
