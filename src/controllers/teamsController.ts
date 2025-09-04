import Teams from "../models/teamsModel";
import { generateCurrentDate } from "../utils/global";


export const createTeam = async(req : any , res : any)=>{
    try {
        const { name,members,leader} = req.body as any;
        const team = {
            name,
            members,
            leader,
            createdAt : generateCurrentDate()       
        };
        const result = new Teams(team);
        await result.save();
        res.status(200);
        res.send({
            status : 1,
            message : "successfull",
            error : "",
            data : ""

        });
    } catch (error : any) {
        res.status(500);
        res.send({
            status : 3,
            message : "failed",
            error : error.message,
            data : ""
        })
    }
};


export const getTeams  = async(req :any,res :any)=>{
    try {
        const teams = await Teams.find();
        if(teams.length>0){
        res.status(200);
        res.send({
        status : 1,
        message : "success",
        error : "",
        data : teams
    })
    }else{
        res.status(200);
        res.send({
        status : 1,
        message : "no team found",
        error : "",
        data : ""
    })
    }
        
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


export const putTeams  = async(req :any,res :any)=>{

};


export const deleteTeams  = async(req :any,res :any)=>{
    try {
    const { id } = req.params;
    console.log("Deleting project with ID:", id);

    const deleted = await Teams.findByIdAndDelete(id);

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