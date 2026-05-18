import express, {type Application, type Request, type Response } from 'express'
import config from './config/env'
import { Pool } from 'pg'

const app : Application = express()
const port = config.portNumber;

//? middleware for different content type of the requst body
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended : true})); 
//? extended : true means that it can parse nested objects in the request body

const pool = new Pool({
    connectionString : config.connectionString
})

app.get('/', (req : Request, res : Response) => {
  res.status(200).json({
    message : 'Hello World! this is an express server!',
    success : true,
    author : 'Md. Sakib Hossen'
    });
})

app.post('/users', async(req : Request, res : Response)=>{
    const body = req.body;
   
    res.status(201).json({
        message : 'User created successfully',
        success : true,
        data : body
    })

})

app.listen(port, () => {
  console.log(`This app listening on port ${port}`)
})
