import { useQuery } from "@tanstack/react-query"
import { fetchBoards } from "../api/boards";
import * as z from "zod"
export const boardsKey = ["boards"]

export function useBoards(){
    return useQuery({
        queryKey: boardsKey,
        queryFn: fetchBoards,
        retry:(failureCount,error)=>{
            if(error instanceof z.ZodError) return false
            return failureCount < 3
        }
    })

}