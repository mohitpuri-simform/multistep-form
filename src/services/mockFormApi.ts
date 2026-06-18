import type { FormSchema } from '../types/dynamicForm';

const mockSchema: FormSchema = {
  fields: [
    {
      id: 'full_name',
      type: 'text',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
      validation: {
        minLength: 3,
        maxLength: 50,
      },
    },
    {
      id: 'email',
      type: 'email',
      label: 'Email Address',
      placeholder: 'you@example.com',
      required: true,
    },
    {
      id: 'availability',
      type: 'radio',
      label: 'Availability',
      required: true,
      options: [
        { label: 'Full Time', value: 'full_time' },
        { label: 'Part Time', value: 'part_time' },
        { label: 'Contract', value: 'contract' },
      ],
    },
  ],
};

export const fetchFormSchema = (): Promise<FormSchema> =>
  new Promise((resolve) => {
    setTimeout(() => resolve(mockSchema), 600);
  });
