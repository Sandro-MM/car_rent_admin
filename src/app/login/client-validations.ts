// validation.ts
import { z } from "zod"

export const loginSchema = z
    .object({
        email: z.string().email("Invalid email"),
        password: z.string().min(1, "Enter Password"),
        remember: z.boolean().optional(),
    })
export type RegisterFormValues = z.infer<typeof loginSchema>
