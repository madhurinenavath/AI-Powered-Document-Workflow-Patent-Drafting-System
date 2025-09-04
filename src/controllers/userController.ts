
import User from '../models/userModel';
import { generateCurrentDate } from '../utils/global';


export const createUsers = async(req : any,res : any)=>{
    try {
    console.log("📥 Incoming data:", req.body);
    const { fullName,email,mobileNumber,joiningDate,createdBy,role,address} = req.body as any;
    const users = {
        fullName,
        email,
        mobileNumber,
        joiningDate,
        createdAt : generateCurrentDate(),
        createdBy,
        modifiedAt : generateCurrentDate(),
        role,
        address
    };
    const result = new User(users);
    await result.save();
    res.status(200);
    res.send({
        status : 1,
        message :"project created successfully",
        error : "",
        data : users
    });
        
    }
    catch (error : any) {
    res.status(500);
    res.send({
        status : 3,
        message :"failed",
        error : "",
        data : ""
    });
    };

};

export const getUsers = async(req : any,res : any)=>{
    try {
        const getuser = await User.find();
        res.status(200);
        res.send({
            status :1,
            message : "successfull",
            error : "",
            data : getuser

        })
    } catch (error : any) {
        res.send({
            status  :3,
            message : "failed",
            error : error.message,
            data : ""
        });
        
    };

};

export const updateUsers = async(req : any,res : any)=>{

};

export const deleteUsers = async(req : any,res : any)=>{
try {
    const { id } = req.params;
    console.log("Deleting project with ID:", id);

    const deleted = await User.findByIdAndDelete(id);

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