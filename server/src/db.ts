


import {Client} from 'pg';

export const client = new Client({
    host: 'localhost',
    user: 'postgres',
    port: 5432,
    database: 'app'
})

export const connectDB = async ()  => {

    try {
        await client.connect();
        console.log('Connected to postgreSQL')
    } 
    
    catch (error) {
        console.error(error)   
    }
    
}

