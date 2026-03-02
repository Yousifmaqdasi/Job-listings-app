
  
  

import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware";

import { 
    getUsers, 
    getUsersById, 
    updateUser, 
    deleteUser } 
from "../controllers/userController";



const userRouter = Router()

userRouter.use(authenticate)

// Get user
userRouter.get('/', getUsers)
userRouter.get('/:id', getUsersById)

//Update user
userRouter.put('/:id', updateUser)


// Delete user
userRouter.delete('/:id', deleteUser)




export default userRouter