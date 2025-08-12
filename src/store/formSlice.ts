import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Form } from '../types/form';

interface FormState {
  forms: Form[];
  currentForm?: Form; 
}

const initialState: FormState = {
  forms: [],
  currentForm: undefined,
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    addForm(state, action: PayloadAction<Form>) {
      state.forms.push(action.payload);
    },
    loadForms(state, action: PayloadAction<Form[]>) {
      state.forms = action.payload;
    },
    setCurrentForm(state, action: PayloadAction<Form>) {
      state.currentForm = action.payload;
    },
    deleteForm(state, action: PayloadAction<string>) {
      state.forms = state.forms.filter(f => f.id !== action.payload);
    },
  },
});

export const { addForm, loadForms, setCurrentForm, deleteForm } = formSlice.actions;
export default formSlice.reducer;