import express, { type Application } from 'express'
import config from './config/env'

const app : Application = express()
const port = config.portNumber;

app.get('/', (req, res) => {
  res.send('Hello World!, this is an express server!');
})

app.listen(port, () => {
  console.log(`This app listening on port ${port}`)
})
