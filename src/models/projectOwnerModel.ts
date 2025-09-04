import mongoose from "mongoose";

const projectOwner = new mongoose.Schema({
    fullName : String,
    companyName : String,
    companyURR  : String,
    email : String,
    mobileNumber : String,

});

const ProjectOwner = mongoose.model('ProjectOwner',projectOwner);

export default ProjectOwner;