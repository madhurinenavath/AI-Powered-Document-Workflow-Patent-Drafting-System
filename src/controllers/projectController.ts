import {v4 as uuidv4} from 'uuid'
import Project from '../models/projectModel'
import { generateCurrentDate } from '../utils/global';



export const createProject = async(req : any, res :any) =>{
    try {
    const {Name,description,filePath,resources,initialBudget,finalBudget,services,teamIds} = req.body as any;
    const project = {
        projectId : uuidv4(),
        Name,
        description,
        createdBy : 123,
        createdAt : generateCurrentDate(),
        modifiedAt : generateCurrentDate(),
        hideStatus : 1,
        deleteStatus : 1,
        progressStatus : 1,
        filePath,
        resources :resources.length >0  ? resources.join(',') : "",
        initialBudget,
        finalBudget,
        services : services.length >0 ? services.join(',') : "",
        teamIds : teamIds
    };
   
    const result = new Project(project);
    await result.save();
    res.status(200);
    res.send({
        status :1,
        message : "project created successfully",
        error : "", 
        data : ""
    });
    }
    catch (error : any) {
        console.log(error.message);
        res.status(500);
        res.send({
        status :3,
        message : "project creation failed",
        error : error.message, 
        data : ""
    });
    };
};

export const getProject = async(req : any, res :any) =>{
   try {
    const {projectId} = req.params;
    const xyz = await Project.findById({where : {projectId : projectId}}); // fetch all projects
    res.status(200).json(xyz);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getProjects = async(req : any, res :any) =>{
   try {
    const projects = await Project.find({deleteStatus : true});
    console.log(projects.length);
    res.status(200);
    res.send({
        status : 1,
        message : "success",
        error : "",
        data : projects
    })
   } catch (error : any) {
    res.status(500).json({ message : error.message});
    res.send({
        status : 3,
        message : "failed",
        error : error.message,
        data : ""
    })
    
   };

};

export const updateProject = async(req : any, res :any) =>{

};

export const deleteProject = async (req: any, res: any) => {
  try {
    const { id } = req.params;
    console.log("Deleting project with ID:", id);

    const deleted = await Project.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).send({
        status: 0,
        message: "Project not found",
        error: "",
        data: ""
      });
    }

    res.status(200).send({
      status: 1,
      message: "Successfully deleted",
      error: "",
      data: deleted
    });

  } catch (error: any) {
    res.status(500).send({
      status: 3,
      message: "Failed",
      error: error?.message
    });
  }
};


