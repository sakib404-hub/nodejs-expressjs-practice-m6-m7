import express, { type Application, type Request, type Response } from 'express'
import config from './config/env'
import { Pool } from 'pg'

const app: Application = express()
const port = config.portNumber;

//? middleware for different content type of the requst body
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));
//? extended : true means that it can parse nested objects in the request body

const pool = new Pool({
    connectionString: config.connectionString
})

const initDB = async () => {
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) NOT NULL UNIQUE,
            age INT NOT NULL,
            isActive BOOLEAN NOT NULL,
            role VARCHAR(50) NOT NULL,

            createdAt TIMESTAMPTZ DEFAULT NOW(),
            updatedAt TIMESTAMPTZ DEFAULT NOW()
            )`)
        await pool.query(`
            CREATE TABLE IF NOT EXISTS products(
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            description TEXT,
            price DECIMAL(10, 2) NOT NULL,

            createdAt TIMESTAMPTZ DEFAULT NOW(),
            updatedAt TIMESTAMPTZ DEFAULT NOW()
            )`)

        console.log('Data is connected successfully');
    } catch (err) {
        console.log(err);
    }
}
initDB();

app.get('/', (req : Request, res : Response)=>{
    res.status(200).json({
        message : 'Hellow world!, this is the root route',
        success : true,
        author : 'Md. Sakib Hossen'
    })
})

app.get('/users', async (req: Request, res: Response) => {

    try {
        const result = await pool.query(`SELECT * FROM users`);

        if(result.rowCount === 0){
            return res.status(200).json({
                message : 'No user exist in the database',
                success : true,
                author : 'Md. Sakib Hossen'
            })
        }

        res.status(200).json({
            message: 'Users retrieved successfully',
            success: true,
            author: 'Md. Sakib Hossen',
            data : result.rows
        });

    } catch (err : any) {
        res.status(500).json({
            success: false,
            message: err.message,
            error : err
        })
    }
})

app.get('/users/:id', async (req : Request, res : Response)=>{
    try{

        const { id } = req.params;

        const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);

        if(result.rowCount === 0){
            return res.status(404).json({
                message : `User with id ${id} is not found`,
                success : false,
                author : 'Md. Sakib Hossen'
            })
        }

        res.status(200).json({
            message : 'User retrieved successfully',
            success : true,
            author : 'Md. Sakib Hossen',
            data : result.rows[0]
        })

    }catch(err : any){
         res.status(500).json({
            success: false,
            message: err.message,
            error : err
        })
    }
})

app.post('/users', async (req: Request, res: Response) => {

    try{
        const {name, email, age , isActive, role} = req.body;

        const result = await pool.query(`INSERT INTO users (name, email, age, isActive, role) VALUES ($1, $2, $3, $4, $5) RETURNING *`, [name, email, age, isActive, role]);


        res.status(201).json({
            message : 'User Created Successfully',
            success : true,
            author : 'Md. Sakib Hossen',
            data : result.rows[0]
        })
        
    }catch(err : any){
         res.status(500).json({
            success: false,
            message: err.message,
            error : err
        })
    }

})

app.delete('/users/:id', async(req : Request, res : Response)=>{
    try{

        const { id } = req.params;

        const result = await pool.query(`DELETE FROM users WHERE id = $1 RETURNING *`, [id]);

        if(result.rowCount === 0){
             return res.status(404).json({
                message : `User with id ${id} is not found`,
                success : false,
                author : 'Md. Sakib Hossen'
            })
        }

        res.status(200).json({
            message : 'User deleted successfully',
            success : true,
            author : 'Md. Sakib Hossen',
            data : result.rows[0]
        })

    }catch(err : any){
          res.status(500).json({
            success: false,
            message: err.message,
            error : err
        })
    }
})

app.put('/users/:id', async(req : Request, res : Response)=>{
    try{

        const { id } = req.params;

        const {name, email, age, isActive, role} = req.body;

        const result = await pool.query(`
            UPDATE users
            SET
            name = COALESCE($1, name),
            email = COALESCE($2, email),
            age = COALESCE($3, age),
            isActive = COALESCE($4, isActive),
            role = COALESCE($5, role),
            updatedAt = NOW()
            WHERE id = $6
            RETURNING *
        `, [name, email, age, isActive, role, id]);

        if(result.rowCount === 0){
             return res.status(404).json({
                message : `User with id ${id} is not found`,
                success : false,
                author : 'Md. Sakib Hossen'
            })
        }

        res.status(200).json({
            message : 'User updated successfully',
            success : true,
            author : 'Md. Sakib Hossen',
            data : result.rows[0]
        })

    }catch(err : any){
          res.status(500).json({
            success: false,
            message: err.message,
            error : err
        })
    }
})

app.listen(port, () => {
    console.log(`This app listening on port ${port}`)
})


