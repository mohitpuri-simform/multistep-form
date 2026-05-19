// onboarding-flow.ts
import AgeStep from '../components/AgeStep/AgeStep';
import { ageSchema } from '../components/AgeStep/schema/ageSchema';

import EmailStep from '../components/EmailStep/EmailStep';
import { emailSchema } from '../components/EmailStep/schema/emailSchema';
import NameStep from '../components/NameStep/NameStep';
import { nameSchema } from '../components/NameStep/schema/NameSchema';

export const onboardingSteps = [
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
