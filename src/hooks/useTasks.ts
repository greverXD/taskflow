import { useQuery } from "@tanstack/react-query"
import { fetchTasks } from "../api/tasks";
import * as z from "zod"

export const tasksKey = ["tasks"]

export function useTasks(boardId:string){
    return useQuery({
        queryKey: [...tasksKey,boardId],
        queryFn:  () => fetchTasks(boardId),
        retry: (failureCount,error) => {
            if(error instanceof z.ZodError) return false
            return failureCount < 3   
        }
    })

}