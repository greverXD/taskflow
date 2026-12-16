import { serverBoardsSchema } from "../schemas/boardSchema";
import type { Board } from "../types";
import { API_URL } from "./config";
import * as z from "zod"


export async function fetchBoards(): Promise<Board[]> {
    const res = await fetch(`${API_URL}/boards`)
    if (!res.ok){
        throw new Error(`Сервер ответил ${res.status}`)
    }
    const data: unknown = await res.json()
    const result = z.array(serverBoardsSchema).safeParse(data)
    if(!result.success){
        console.error("сервер отдал неправильные данные:\n" + z.prettifyError(result.error))
        throw result.error
    }
    return result.data
}

export async function createBoard(title:string): Promise<Board>{
    const res = await fetch (`${API_URL}/boards`,{
        method: "POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({title})
    });
    if(!res.ok){
        throw new Error(`Сервер ответил ${res.status}`)
    }
    const data: Board = await res.json()
    return data
}