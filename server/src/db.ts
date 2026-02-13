


import {Pool} from 'pg';

export const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    port: 5432,
    database: 'app'
})

export const connectDB = async ()  => {

    try {
        await pool.query('SELECT 1')
        console.log('Connected to postgreSQL')
    } 
    
    catch (error) {
        console.error(error)   
    }
    
}

