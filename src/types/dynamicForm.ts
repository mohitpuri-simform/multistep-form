export type FieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'radio'
  | 'select'
  | 'checkbox'
  | 'number';

export interface FieldValidation {
  minLength?: number;
  maxLength?: number;
  regex?: string;
  min?: number;
  max?: number;
}

export interface FieldOption {
  label: string;
  value: string;
}

export interface DynamicFieldConfig {
  id: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  required?: boolean;
  defaultValue?: string | boolean | number;
  validation?: FieldValidation;
  options?: FieldOption[];
}

export interface FormSchema {
  fields: DynamicFieldConfig[];
}
