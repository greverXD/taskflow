import { useQuery } from "@tanstack/react-query"
import { fetchBoards } from "../api/boards";

export const boardsKey = ["boards"]

export function useBoards(){
    return useQuery({
        queryKey: boardsKey,
        queryFn: fetchBoards
    })

}