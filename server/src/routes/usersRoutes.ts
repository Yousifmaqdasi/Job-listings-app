
  

import { Router } from "express";

const userRouter = Router()



// Get user
userRouter
    .get('/', getUsers)
    .get('/:id', getUsersById)


// Create user
userRouter
    .post('/', createUser)


// Update user
userRouter
    .put('/:id', updateUser)


// Delete user
userRouter
    .delete('/:id', deleteUser)





export default userRouter