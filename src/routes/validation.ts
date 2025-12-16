import { z } from 'zod';

//////////////////////////////////////////sample SCHEMAS//////////////////////////////////////////
export const emptyObject = z.object({})

export const sampleUpdateSchema = z.object({
    id: z.number().int(),
    name: z.string().min(3).max(50)
})
