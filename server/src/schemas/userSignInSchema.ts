


import z from 'zod';


const signInformSchema = z.object({
    
    email: z
    .email()
    .trim(),

    password: z
    .string()
    .min(1, 'Password is required')
})


export const validateSignInForm = (data: unknown) => {
    return signInformSchema.safeParse(data)
}
