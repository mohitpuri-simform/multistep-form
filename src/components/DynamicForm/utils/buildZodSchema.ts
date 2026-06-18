import z from 'zod';
import type { DynamicFieldConfig } from '../../../types/dynamicForm';

export function buildZodSchema(fields: DynamicFieldConfig[]) {
  const shape: Record<string, z.ZodTypeAny> = {};

  for (const field of fields) {
    shape[field.id] = buildFieldValidator(field);
  }

  return z.object(shape);
}

function buildFieldValidator(field: DynamicFieldConfig) {
  const required = field.required;

  switch (field.type) {
    case 'text':
    case 'password': {
      let schema = z.string();
      if (required) schema = schema.min(1, `${field.label} is required`);
      if (field.validation?.minLength) {
        schema = schema.min(
          field.validation.minLength,
          `${field.label} must be at least ${field.validation.minLength} characters`
        );
      }
      if (field.validation?.maxLength) {
        schema = schema.max(
          field.validation.maxLength,
          `${field.label} must be at most ${field.validation.maxLength} characters`
        );
      }
      return schema;
    }

    case 'email': {
      if (field.validation?.regex) {
        let schema = z
          .string()
          .regex(new RegExp(field.validation.regex), 'Invalid email address');
        if (required) schema = schema.min(1, `${field.label} is required`);
        return schema;
      }
      const schema = z.email('Invalid email address');
      return schema;
    }

    case 'radio':
    case 'select': {
      if (!field.options?.length) return z.string();
      const values = field.options.map((o) => o.value) as [string, ...string[]];
      const schema = z.enum(values, {
        error: () => ({
          message: `Please select a ${field.label.toLowerCase()}`,
        }),
      });
      return schema;
    }

    case 'checkbox': {
      const schema = z.boolean();
      if (required) return schema.refine(Boolean, `${field.label} is required`);
      return schema;
    }

    case 'number': {
      let schema = z.number({
        error: () => ({ message: `${field.label} must be a number` }),
      });
      if (field.validation?.min !== undefined)
        schema = schema.min(field.validation.min);
      if (field.validation?.max !== undefined)
        schema = schema.max(field.validation.max);
      return schema;
    }

    default:
      return z.string().optional();
  }
}
