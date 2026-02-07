


import * as z from 'zod';


export const signUpformSchema = z.object({

    firstName: z
    .string()
    .min(3, 'First name must be at least 3 characters')
    .max(20, 'Too long! First name must be 20 characters or less'),

    lastName: z
    .string()
    .min(3, 'Last name must be 3 or more characters')
    .max(20, 'Too long! Last name must be 20 characters or less'),
    
    email: z.email(),

    phoneNumber: z
    .string()
    .min(8, "Phone number is too short")
    .max(15, "Phone number is too long")
    .regex(/^\+[1-9]\d{7,14}$/, 'Phone number must start with + and contain only digits'),

    password: z
    .string()
    .min(8, 'Password must be 8 or more characters')
    .max(30, 'Too long! Password must be 30 characters or less')
})



export const signInFormSchema = z.object({
    
    email: z.email(),

    password: z
    .string()
    .min(8, 'Password must be 8 or more characters')
    .max(30, 'Too long! Password must be 30 characters or less')
})

