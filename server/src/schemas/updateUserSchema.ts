

import z, { string } from 'zod'

const updateUserSchema = z.object({

    firstName: z
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters')
    .max(40, 'Too long! First name must be 40 characters or less')
    .regex(/^[A-Za-z]+$/, 'First name can only contain letters')
    .optional(),

    lastName: z
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters')
    .max(40, 'Too long! Last name must be 40 characters or less')
    .regex(/^[A-Za-z]+$/, 'Last name can only contain letters')
    .optional(),
    
    email: z
    .email()
    .trim()
    .optional(),

    phoneNumber: z
    .string()
    .trim()
    .min(8, "Enter a valid phone number")
    .max(15, "Enter a valid phone number")
    .regex(/^\+[1-9]\d{7,14}$/, 'Phone number must start with + and contain only digits')
    .optional()
})

export const validateUpdateUserSchema = (data: unknown) => {
    return updateUserSchema.safeParse(data)
}

