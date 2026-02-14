


import z from 'zod'

export const jobsSchema = z.object({
  job_id: z.string(),
  employer_name: z.string(),
  employer_logo: z.string().nullable(),
  job_title: z.string(),
  job_employment_type: z.string().nullable(),
  job_posted_at: z.string().nullable(),
  job_location: z.string(),
  job_description: z.string().optional(),
  employer_website: z.string().nullable().optional(),
  job_apply_link: z.string().optional(),
})

export const jobsResponseSchema = z.object({
    data: z.array(jobsSchema)
})

export type Job = z.infer<typeof jobsSchema>