
  
  

import { Router } from "express";

import { 
    getUsers, 
    getUsersById, 
    createUser, 
    updateUser, 
    deleteUser } 
from "../controllers/userController";



const userRouter = Router()



// Get user
userRouter
    .get('/', getUsers)
    .get('/:id', getUsersById)


// Create user
userRouter
    .post('/', createUser)


// Update user, (using patch here because user might only want to change a specific thing rather than updating everything)
userRouter
    .patch('/:id', updateUser)


// Delete user
userRouter
    .delete('/:id', deleteUser)




export default userRouter