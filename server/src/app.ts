



import express from 'express';
import { Request, Response, NextFunction } from 'express';
import userRouter from './routes/usersRoutes';
import jobRouter from './routes/jobsRoutes';
import cors from 'cors'

const app = express();

app.use(express.json())
app.use(cors())


app.get('/', (req, res) => {
    res.send('Welcome to my HomePage')
})


app.use('/api/users', userRouter)
app.use('/api/jobs', jobRouter)


app.get('/health', (req, res) => {
    res.status(200).json({status: 'ok'})
})


// ERROR HANDLERS //

app.use((req: Request, res: Response) => {
    res.status(404).json({message: 'Not found'})
})

// ERROR HANDLERS //


export default app