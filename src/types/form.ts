export interface FormField {
  id: string;
  type: string;
  label: string;
  required: boolean;
  defaultValue?: string;
  validationRules: ValidationRule[];
  isDerived?: boolean;
  derivedFrom?: string[];
  derivedFormula?: string;
}
export interface ValidationRule {
  type: 'notEmpty' | 'minLength' | 'maxLength' | 'email' | 'customPassword';
  value?: any;
}

export interface Form {
  id: string;
  name: string;
  createdAt: string;
  fields: FormField[];
}
