import mongoose from "mongoose";

const teams = new mongoose.Schema({
    name : String,
    members : String,
    leader : String,
    createdAt : String,
    createdBy : String,
    modifiedAt : String
});
const data = mongoose.model('Teams',teams);

export default data;