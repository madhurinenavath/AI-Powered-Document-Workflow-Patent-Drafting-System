import express from  "express"
import { createTeam, deleteTeams, getTeams, putTeams } from "../controllers/teamsController";
import { authorization } from "../middleware/auth";


const route = express.Router();


route.post('/teams',authorization,createTeam);

route.get('/teams',authorization,getTeams);

route.put('/teams',authorization,putTeams);

route.delete('/teams/:id',authorization,deleteTeams);


export default route;