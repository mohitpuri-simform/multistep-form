import type { DynamicFieldConfig } from '../../../types/dynamicForm';

export function buildDefaultValues(
  fields: DynamicFieldConfig[]
): Record<string, unknown> {
  return fields.reduce<Record<string, unknown>>((acc, field) => {
    if (field.defaultValue !== undefined) {
      acc[field.id] = field.defaultValue;
      return acc;
    }

    switch (field.type) {
      case 'checkbox':
        acc[field.id] = false;
        break;
      case 'number':
        acc[field.id] = 0;
        break;
      default:
        acc[field.id] = '';
    }

    return acc;
  }, {});
}
