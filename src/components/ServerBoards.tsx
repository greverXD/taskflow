import { useBoards } from "../hooks/useBoards"




function ServerBoards(){
const {data: boards = [],isPending,isError, error} = useBoards()
    if(isPending)return <p>Загрузка...</p>
    if(isError) return <p>Ошибка:{error.message}</p>
    return(
        <ul>
            {boards.map((board)=>
            <li key={board.id}>{board.title}</li>
            )}
        </ul>
    )
}

export default ServerBoards;