import mongoose from "mongoose";

const project = new mongoose.Schema({
    projectId : String,
    Name : String,
    description : String,
    createdBy : String,
    createdAt : String,
    modifiedAt : String,
    hideStatus : Boolean,
    deleteStatus : Boolean,
    progressStatus : Number,
    filePath : String,
    resources : String,
    initialBudget : Number,
    finalBudget : Number,
    services : String,
    teamIds : []
});

const Project = mongoose.model('Project',project);

export default Project;