import { serverUserSchema } from "../schemas/loginSchema";
import type { User } from "../types";
import { API_URL } from "./config";
import * as z from "zod"


export async function loginRequest(email:string,password:string):Promise<{user:User,token:string}> {
    const res = await fetch(`${API_URL}/users?email=${email.toLowerCase()}`)
    if(!res.ok){
        throw new Error(`Сервер ответил ${res.status}`)
    }
    const data: unknown = await res.json()
    const result = z.array(serverUserSchema).safeParse(data)
    if(!result.success){
        console.error("Сервер прислал неверные данные\n" + z.prettifyError(result.error))
        throw result.error
    }
    const found = result.data[0]
    if(!found || password !== found.password){
        throw new Error("Неверный email или пароль")
    }
    const user: User = {
        id:found.id,
        email:found.email,
        name:found.name
    }

    return {user,token:`fake-token-${found.id}`}
}