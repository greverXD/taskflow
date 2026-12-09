import { useMutation, useQueryClient } from "@tanstack/react-query";
import { tasksKey } from "./useTasks";
import type { TaskFormValues } from "../schemas/taskSchema";
import { patchTask,createTask, removeTask } from "../api/tasks";
import type { Task } from "../types";



export function useTaskMutation(){
    const queryClient = useQueryClient()

    function refresh(){
        queryClient.invalidateQueries({queryKey: tasksKey})
    }

    const createMutation = useMutation({
        mutationFn: (data: {values: TaskFormValues; boardId: string})=> createTask(data.values,data.boardId),
        onSuccess:refresh,
    })

    const patchMutation = useMutation({
        mutationFn:(data:{id: string; changes: Partial<Task>})=>patchTask(data.id,data.changes),
        onSuccess: refresh
    })

    const removeMutation = useMutation({
        mutationFn: removeTask,
        onSuccess:refresh
    })

    return{
        addTask: (values:TaskFormValues,boardId:string)=>createMutation.mutate({values,boardId}),
        updateTask: (id: string, changes: Partial<Task>)=> patchMutation.mutate({id,changes}),
        deleteTask: (id:string) => removeMutation.mutate(id)
    }
}