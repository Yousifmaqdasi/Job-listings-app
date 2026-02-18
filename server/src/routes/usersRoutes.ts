
  
  

import { Router } from "express";

import { 
    getUsers, 
    getUsersById, 
    updateUser, 
    deleteUser } 
from "../controllers/userController";



const userRouter = Router()



// Get user
userRouter
    .get('/', getUsers)
    .get('/:id', getUsersById)

// Update user, (using patch here because user might only want to change a specific thing rather than updating everything)
userRouter
    .put('/:id', updateUser)


// Delete user
userRouter
    .delete('/:id', deleteUser)




export default userRouter