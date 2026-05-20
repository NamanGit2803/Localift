const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    id: {type: String, required: true, unique: true},
    id2: {type: String, unique: true},
    title: {type: String, required: true},
    slug: {type: String, required: true, unique: true},
    img: [String],
    category: {type: String, required: true},
    baseCategory: {type: String, required: true},
    brand: {type: String},
    storeId: {type: String, unique: true, required: true},
    size: {type: String, required: true},
    size2: {type: String},
    price: {type: String, required: true},
    price2: {type: String},
    sellingCount: {type: Number, default: 0},
    description: {type: String, required: true},
    originCountry: {type: String, required: true},
    productLife: {type: String, required: true},
    ManufacturerName: {type: String, required: true}
        
    
}, {timestamps:true});

mongoose.models = {}
export default mongoose.model("product", ProductSchema);
   