

import * as z from 'zod';



export const signUpformSchema = z.object({

    firstName: z
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(40, 'Too long! First name must be 40 characters or less')
    .regex(/^[A-Za-z]+$/, 'First name can only contain letters'),

    lastName: z
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(40, 'Too long! Last name must be 40 characters or less')
    .regex(/^[A-Za-z]+$/, 'Last name can only contain letters'),
    
    email: z
    .email()
    .trim(),

    phoneNumber: z
    .string()
    .trim()
    .min(8, "Enter a valid phone number")
    .max(15, "Enter a valid phone number")
    .regex(/^\+[1-9]\d{7,14}$/, 'Phone number must start with + and contain only digits'),

    password: z
    .string()
    .min(8, 'Password must be 8 or more characters')
    .max(30, 'Too long! Password must be 30 characters or less')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
})


export type SignUpForm = z.infer<typeof signUpformSchema>





export const signInFormSchema = z.object({
    
    email: z
    .email()
    .trim(),

    password: z
    .string()
    .min(1, 'Password is required')
})


export type SignInForm = z.infer<typeof signInFormSchema>
