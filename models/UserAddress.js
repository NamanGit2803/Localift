const mongoose = require('mongoose');

const UserAddressSchema = new mongoose.Schema({
    name: {type: String, required: true},
    addressType: {type: String, required: true},
    buildingDetail: {type: String, required: true},
    floor : {type: String},
    nearbyLandmark: {type: String},
    area: {type: String, required: true},
    userMobile: {type: String, required: true},
    mobile: {type: String, required: true},

}, {timestamps:true});

mongoose.models = {}
export default mongoose.model("UserAddress", UserAddressSchema);