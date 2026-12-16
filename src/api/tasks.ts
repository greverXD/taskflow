
import type { Task } from "../types";
import { API_URL } from "./config";
import * as z from "zod"
import { serverTaskSchema, type TaskFormValues } from "../schemas/taskSchema"


export async function fetchTasks(boardId:string): Promise<Task[]>{
    const res = await fetch(`${API_URL}/tasks?boardId=${boardId}`)
    if(!res.ok){
        throw new Error(`Сервер ответил: ${res.status}`)
    }

    const data: unknown = await res.json()
    const result = z.array(serverTaskSchema).safeParse(data)
    if(!result.success){
        console.error("Сервер прислал неерные данные:\n" + z.prettifyError(result.error))
        throw result.error
    }
    return result.data
}

export async function createTask(values:TaskFormValues,boardId:string): Promise<Task>{
    const res = await fetch(`${API_URL}/tasks`,{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({...values,status: "todo", boardId})
    })
    if(!res.ok){
        throw new Error(`Сервер ответил: ${res.status}`)
    }
    const data: Task = await res.json()
    return data;
}

export async function patchTask(id:string, changes:Partial<Task>):Promise<Task> {
    const res = await fetch(`${API_URL}/tasks/${id}`,{
        method:"PATCH",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify(changes)
    })    
        if(!res.ok){
        throw new Error(`Сервер ответил: ${res.status}`)
    }
    const data: Task = await res.json()
    return data;
}

export async function removeTask(id:string):Promise<void> {
    const res = await fetch(`${API_URL}/tasks/${id}`, {method:"DELETE"})
    if(!res.ok){
        throw new Error(`Сервер ответил: ${res.status}`)
    }
}