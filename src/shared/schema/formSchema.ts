import z from 'zod';
import { onboardingSteps } from '../../config/onboardingSteps.constant';

export const formSchemaCombined = onboardingSteps.reduce(
  (acc, step) => acc.extend(step.schema),

  z.object({})
);
