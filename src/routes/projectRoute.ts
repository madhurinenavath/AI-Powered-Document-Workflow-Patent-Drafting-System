import express from 'express'
import { createProject, deleteProject, getProject, getProjects, updateProject } from '../controllers/projectController';
import { authorization } from '../middleware/auth';


const routes = express.Router();


routes.get('/project', authorization,getProject);

routes.get('/projects', authorization,getProjects);

routes.post('/project',authorization,createProject);

routes.put('/project',authorization,updateProject);

routes.delete('/project/:id',authorization,deleteProject);


export default routes;