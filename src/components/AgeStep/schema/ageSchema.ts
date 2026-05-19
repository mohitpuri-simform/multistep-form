import z from 'zod';

export const ageSchema = z.object({
  age: z
    .number()
    .min(18, 'Age must be at least 18')
    .max(120, 'Age must be less than or equal to 120'),
});

export type AgeSchemaType = z.infer<typeof ageSchema>;
