import z from "zod";


export const loginSchema = z.object({
    email: z.email("Некорректный email"),
    password: z.string().min(1,"Введите пароль")
})

export const serverUserSchema = z.object({
    id:z.string(),
    email: z.string(),
    password: z.string(),
    name: z.string()
})

export type LoginFormValues = z.infer<typeof loginSchema>