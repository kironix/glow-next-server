import { z } from 'zod';

const createDevValidation = z.object({
  // Add your validation schema here
});

export const devValidation = {
  createDevValidation,
};
