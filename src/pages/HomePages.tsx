import { Link } from "react-router"
import { boardSchema,type BoardFormValues } from "../schemas/boardSchema"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createBoard } from "../api/boards"
import { boardsKey, useBoards} from "../hooks/useBoards"
import { getErrorText } from "../utils/getErrorText"




function HomePages(){
    "use no memo"

    const queryClient = useQueryClient()
    
    const {data: boards = [],isPending,isError, error} = useBoards()
    const createBoardMutation = useMutation({
        mutationFn:createBoard,
        onSuccess:()=>{
            queryClient.invalidateQueries({queryKey:boardsKey})
        }
    })
   
    const {register, handleSubmit,reset,setError, formState: {errors}} = useForm<BoardFormValues>({
        resolver: zodResolver(boardSchema),
        defaultValues: {title: ""},
        mode: "onTouched"
    }) 

    function onValid(data: BoardFormValues){
        
        const exist = boards.some((b)=> b.title.toLowerCase() === data.title.toLowerCase())
        if(exist){
            setError("title",{message:"Доска с таким именем есть"})
            return
        }
        createBoardMutation.mutate(data.title)
        reset()
    }
    return(
        <div><h2>Мои доски</h2>
        {isPending && <p>Загрузка...</p>}
        {isError && <p>Не удалось загрузить доску {getErrorText(error)}</p>}
        <ul>
            {boards.map((board)=>(
                <li key={board.id}>
                    <Link to={`/boards/${board.id}`}>{board.title}</Link>
                </li>
            ))}
        </ul>

        <form onSubmit={handleSubmit(onValid)}>
            <input {...register("title")} aria-invalid={errors.title ? true : false}/>
            {errors.title &&<p className="form-error">{errors.title.message}</p>}
            <button type="submit">Создать доску</button>
        </form>
        </div>
    )
}
export default HomePages