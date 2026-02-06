


import * as z from 'zod';


const formSchema = z.object({
    firstName: z.string().min(3, 'First name must be 3 or more characters'),
    lastName: z.string().min(3, 'Last name must be 3 or more characters'),
    email: z.email(),
    phoneNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/).min(6, 'Phone number is too short'),
    password: z.string().min(8, 'Password must be 8 or more characters')
})

type FormData = z.infer<typeof formSchema>

export const validateForm = (form: FormData) => {
    return formSchema.safeParse(form)
}

