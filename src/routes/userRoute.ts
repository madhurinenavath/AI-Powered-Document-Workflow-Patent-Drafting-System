import express from 'express' 
import { authorization } from '../middleware/auth';
import { createUsers, deleteUsers, getUsers, updateUsers } from '../controllers/userController';

const userroutes = express.Router();

userroutes.post('/users',authorization,createUsers);

userroutes.get('/users',authorization,getUsers);

userroutes.put('/users',authorization,updateUsers);

userroutes.delete('/users/:id',authorization,deleteUsers);

export default userroutes;