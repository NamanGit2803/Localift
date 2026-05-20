const mongoose = require('mongoose');

const CategorySchema = new mongoose.Schema({
    categoryName: {type: String, requred: true, unique: true},
    baseCategoryName: {type: String, requred: true}
        
}, {timestamps:true});

mongoose.models = {}
export default mongoose.model("User", CategorySchema);