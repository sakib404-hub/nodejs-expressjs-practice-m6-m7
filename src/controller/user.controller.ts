import type { IncomingMessage, ServerResponse } from "http";
import { sendResponse } from "../uitility/sendResponse";
import { readFile, writeFile } from "../service/user.service";
import type { User } from "../types/types";
import { bodyParser } from "../uitility/utility";


export const handleUserRoute = async (req : IncomingMessage, res : ServerResponse) =>{
    const url = req.url;
    const method = req.method;

    const urlParts = url?.split('/') ?? [];

    const id = urlParts[1] === 'users' ? urlParts[2] ? Number(urlParts[2]) : null : null;

    if(url === '/users' && method === 'GET'){

        const users = await readFile();
        sendResponse(res, 200, true, 'This is the user route you can get information from here!', users);
    }else if(method === 'GET' && id !== null){

        const users = await readFile();
        
        const user = users.find((user : User)=> user.id === id)

        if(!user){
            return sendResponse(res, 404, false, 'User with id is not found')
        }
        sendResponse(res, 200, true, 'User found', user);
    }else if(method === 'POST' && url === '/users'){
        const body = await bodyParser(req);
        const users = await readFile();
        const newUser : User = {
            ...body
        }

        const isUserExistWithId = users.some((u : User) => u.id === newUser.id);

        const isUserExistWithEmail = users.some((u : User) =>  u.email === newUser.email)


        if(isUserExistWithId){
            return sendResponse(res, 400, false, 'User with id already Exist');
        }else if(isUserExistWithEmail){
            return sendResponse(res, 400, false, 'User with email already Exist');
        }

        users.push(newUser);
        writeFile(users);

        sendResponse(res, 200, true, 'User created successfully', newUser);
    }else if(method === 'PUT' && id !== null){
        const body = await bodyParser(req);

        const users = await readFile();

        const index = users.findIndex((u : User) => u.id === id);

        if(index === -1){
            return sendResponse(res, 404, false, 'User with id is not found');
        }

        const updatedUser  : User = {
            id : users[index].id,
            ...body
        }

        users[index] = updatedUser;
        writeFile(users);

        sendResponse(res, 200, true, 'User updated successfully', updatedUser);
    }else if(method === 'DELETE' && id !== null){

        const users = await readFile();

        const index = users.findIndex((u : User)=>  u.id === id);

        if(index === -1){
            return sendResponse(res, 404, false, 'User with id is not found');
        }

        users.splice(index, 1);
        writeFile(users);

        sendResponse(res, 200, true, 'User deleted successfully');
    }else{
        sendResponse(res, 404, false, 'Route not found');
    }
}