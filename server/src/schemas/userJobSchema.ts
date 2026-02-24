


import { z } from "zod";

const saveJobSchema = z.object({
  jobId: z.string()
  .min(1, "Job ID is required")
  .trim(),
})


export const validateUserJobSchema = (data: unknown) => {
  return saveJobSchema.safeParse(data)
}