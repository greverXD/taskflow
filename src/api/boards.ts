import type { Board } from "../types";

const API_URL = "http://localhost:3000"

export async function fetchBoards(): Promise<Board[]> {
    const res = await fetch(`${API_URL}/boards`)
    if (!res.ok){
        throw new Error(`Сервер ответил ${res.status}`)
    }
    const data: Board[] = await res.json()
    return data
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