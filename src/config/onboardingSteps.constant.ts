// onboarding-flow.ts
import type z from 'zod';
import AgeStep from '../components/AgeStep/AgeStep';
import { ageSchema } from '../components/AgeStep/schema/ageSchema';

import EmailStep from '../components/EmailStep/EmailStep';
import { emailSchema } from '../components/EmailStep/schema/emailSchema';
import NameStep from '../components/NameStep/NameStep';
import { nameSchema } from '../components/NameStep/schema/NameSchema';
import type { ComponentType } from 'react';
import type { FieldValues } from 'react-hook-form';

export type OnboardingFormValues = {
  name: string;
  email: string;
  age: number;
};

export type Step<TFieldValues extends FieldValues> = {
  id: string;
  component: ComponentType;
  schema: z.ZodObject<{
    [K in keyof TFieldValues]?: z.ZodTypeAny;
  }>;
};

export const onboardingSteps: Step<OnboardingFormValues>[] = [
  {
    id: 'name',
    component: NameStep,
    schema: nameSchema,
  },
  {
    id: 'email',
    component: EmailStep,
    schema: emailSchema,
  },
  {
    id: 'age',
    component: AgeStep,
    schema: ageSchema,
  },
];
