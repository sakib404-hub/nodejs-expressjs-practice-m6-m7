import type { ServerResponse } from "http"


export const sendResponse = (res : ServerResponse, statusCode : number, success : boolean, message : string, data ? : any) => {

    res.writeHead(statusCode, {
        'content-type' : 'application/json'
    })

    res.end(JSON.stringify({
        message,
        success,
        data : data ? data : null
    }))
}