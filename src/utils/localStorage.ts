import { Form } from '../types/form';

export const saveFormsToLocalStorage = (forms: Form[]) => {
  localStorage.setItem('forms', JSON.stringify(forms));
};

export const getFormsFromLocalStorage = (): Form[] => {
  const forms = localStorage.getItem('forms');
  return forms ? JSON.parse(forms) : [];
};
