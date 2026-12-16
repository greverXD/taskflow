import * as z from "zod"

export function getErrorText(error: Error){
    if(error instanceof z.ZodError) return "Сервер прислал неверные данные"
    return error.message
}