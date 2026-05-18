import { createServer, IncomingMessage, ServerResponse, type Server } from "http";
import { routeHandler } from "./routes/route";
import config from "./config/env";


const server : Server = createServer((req : IncomingMessage, res : ServerResponse)=>{

    routeHandler(req, res);

})

server.listen(config.portNumber, ()=>{
    console.log(`This server is listening on port ${config.portNumber}`);
})