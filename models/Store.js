const mongoose = require('mongoose');

const StoreSchema = new mongoose.Schema({
    storeName: {type: String, required: true},
    storeId: {type: String, required: true, unique: true},
    ownerName: {type: String, required: true},
    mobile: {type: String, required: true, unique: true},
    address: {type: String, unique: true, required: true},
    storeOpen : {type: Boolean, required: true},
    storeOpeningDay : [String],
    storeTiming : [{openingTime: String},{closingTime: String}],
        
}, {timestamps:true});

mongoose.models = {}
export default mongoose.model("Store", StoreSchema);