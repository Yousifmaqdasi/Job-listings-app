



import express from 'express';
import userRouter from './routes/usersRoutes';
import { jobsRouter } from './routes/jobsRoutes';

const app = express();
app.use(express.json())


app.get('/', (req, res) => {
    res.send('Welcome to my HomePage')
})


app.use('/api/users', userRouter)
app.use('/api/jobs', jobsRouter)


app.get('/health', (req, res) => {
    res.status(200).json({status: 'ok'})
})


export default app