import { useNavigate, useParams,Link } from "react-router"
import { useKeyPress } from "../hooks/useKeyPress"
import { useTasks } from "../hooks/useTasks"
import { useTaskMutation } from "../hooks/useTaskMutation"
import { useEffect, useRef, useState } from "react"
import type { Task } from "../types"
import { useDebounce } from "../hooks/useDebounce"


function TaskDetails(){
    
    const {boardId,taskId} = useParams()
    const {data: tasks = []} = useTasks(boardId ?? "")
    
    const task = tasks.find((t)=> t.id === taskId)
    const navigate = useNavigate()
    useKeyPress("Escape", ()=> navigate(`/boards/${boardId}`))

    if(!task){
        return <p>Задача не найдена</p> 
        
       
    }
    return <TaskEditor key={task.id} task={task}/>
}


function TaskEditor({task}:{task:Task}){
    const {updateTask} = useTaskMutation()
    const [title,setTitle] = useState(task.title)
    const [description,setDescription] = useState(task.description)
    const debounceTitle = useDebounce(title,500)
    const debounceDescription = useDebounce(description,500)
    const lastSaved = useRef({title:task.title,description:task.description})
    useEffect(()=>{
        const saved = lastSaved.current
        if(debounceTitle === saved.title && debounceDescription === saved.description) return
        lastSaved.current = {title: debounceTitle, description: debounceDescription}
        updateTask(task.id,{title: debounceTitle, description: debounceDescription})
    },[debounceTitle,debounceDescription,task.id,updateTask])

    return(
        <div className="task-details"> 
        <input value={title} onChange={(e)=>setTitle(e.target.value)}/>
        <input value={description} onChange={(e)=>setDescription(e.target.value)} />
        <p>Время: {task.dueDate}</p>
        <p>Приоритет: {task.priority ?? 'Не указан'}</p>
        <p>Статус: {task.status}</p>
        <Link to={`/boards/${task.boardId}`}>Назад</Link>
        </div>
    )
}


export default TaskDetails