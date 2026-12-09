import { useQuery } from "@tanstack/react-query"
import { fetchTasks } from "../api/tasks";

export const tasksKey = ["tasks"]

export function useTasks(boardId:string){
    return useQuery({
        queryKey: [...tasksKey,boardId],
        queryFn:  () => fetchTasks(boardId)
    })

}