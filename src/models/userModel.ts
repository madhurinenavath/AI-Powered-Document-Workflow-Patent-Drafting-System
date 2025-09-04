import mongoose from "mongoose";

const users = new mongoose.Schema({
    fullName : String,
    email : String,
    mobileNumber : Number,
    joiningDate : Number,
    createdAt : String,
    createdBy : String,
    modifiedAt : String,
    role : String,
    address : {}

});

const User = mongoose.model('User',users);

export default User;