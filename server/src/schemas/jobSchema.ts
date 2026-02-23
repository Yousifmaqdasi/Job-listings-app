


import z from 'zod'

export const jobsSchema = z.object({
  slug: z.string(),
  company_name: z.string(),
  title: z.string(),
  job_types: z.array(z.string()),
  created_at: z.number(),
  location: z.string(),
  description: z.string(),
  url: z.string().optional(),
  tags: z.array(z.string()).optional()
})

export const jobsResponseSchema = z.object({
  data: z.array(jobsSchema)
})

export type Job = z.infer<typeof jobsSchema>

    
     