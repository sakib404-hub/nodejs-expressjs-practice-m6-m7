import path from "path";
import fs from "fs";


const filePath = path.join(process.cwd(), './src/database/users.json');

export const readFile = async () =>{
    
    const users = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(users);
}

export const writeFile = async( users : any) =>{
    fs.writeFileSync(filePath, JSON.stringify(users));
}   