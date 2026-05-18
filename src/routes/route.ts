import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../uitility/sendResponse";
import { handleUserRoute } from "../controller/user.controller";


export const routeHandler = (req : IncomingMessage, res : ServerResponse) => {

    const url = req.url;
    const method = req.method;

    if(url === '/' && method === 'GET'){

       sendResponse(res, 200, true, 'This is the Root route');
    }else if(url?.startsWith('/users')){

       handleUserRoute(req, res);
    }
}