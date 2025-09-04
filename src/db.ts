import mongoose from "mongoose"

const connectdb = async()=>{
    try{
    await mongoose.connect('mongodb+srv://Madhuri:Madhuri123@myfirstcluster.7mtpgnf.mongodb.net/?retryWrites=true&w=majority&appName=myfirstcluster')
    console.log("database connected succesfully")
    }catch(error : any){
        console.log(error.message);
    }
}

export default connectdb;