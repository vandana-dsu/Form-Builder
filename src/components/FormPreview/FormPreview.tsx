import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { TextField, Typography, Button, createTheme, ThemeProvider, Snackbar, Alert } from '@mui/material';
import { FormField, ValidationRule } from '../../types/form';
import '../../index.css';
import { useNavigate } from 'react-router-dom';

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#90caf9' },
    background: { default: '#121212', paper: '#1e1e1e' },
    text: { primary: '#ffffff', secondary: '#b0bec5' },
  },
});
  const FormPreview: React.FC = () => {
  const navigate = useNavigate();
  const currentForm = useSelector((state: RootState) => state.form.currentForm);
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [openSnackbar, setOpenSnackbar] = useState(false);

  useEffect(() => {
    if (currentForm) {
      const initialValues: Record<string, any> = {};
      currentForm.fields.forEach((field: FormField) => {
        initialValues[field.id] = field.defaultValue || '';
      });
      setFormValues(initialValues);
    }
  }, [currentForm]);

  const handleChange = React.useCallback((fieldId: string, value: any) => {
    setFormValues((prevValues) => ({ ...prevValues, [fieldId]: value }));
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    currentForm?.fields.forEach((field: FormField) => {
      const value = formValues[field.id];
      if (field.required && !value) {
        newErrors[field.id] = `${field.label} is required.`;
      }
      field.validationRules.forEach((rule: ValidationRule) => {
        switch (rule.type) {
          case 'minLength':
            if (value && value.length < rule.value) {
              newErrors[field.id] = `${field.label} must be at least ${rule.value} characters long.`;
            }
            break;
          case 'maxLength':
            if (value && value.length > rule.value) {
              newErrors[field.id] = `${field.label} must be no more than ${rule.value} characters long.`;
            }
            break;
          case 'email':
            if (value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
              newErrors[field.id] = `${field.label} must be a valid email address.`;
            }
            break;
          case 'customPassword':
            if (value && !/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/.test(value)) {
              newErrors[field.id] = `${field.label} must be at least 8 characters long and contain at least one number.`;
            }
            break;
          default:
            break;
        }
      });
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  if (validateForm()) {
    setOpenSnackbar(true);
    console.log('Form submitted:', formValues);

    // Navigate after 1 second (same as Snackbar autoHideDuration)
    setTimeout(() => {
      navigate('/myforms');
    }, 1000);
  }
};

  useEffect(() => {
    currentForm?.fields.forEach((field: FormField) => {
      if (field.derivedFrom) {
        const derivedValue = calculateDerivedValue(field, formValues);
        if (derivedValue !== formValues[field.id]) {
          handleChange(field.id, derivedValue);
        }
      }
    });
  }, [formValues, currentForm, handleChange]);

  const calculateDerivedValue = (field: FormField, formValues: Record<string, any>) => {
    // Placeholder for derived field calculation logic
    return 'Derived Value';
  };

  if (!currentForm) {
    return (
      <ThemeProvider theme={darkTheme}>
        <div className="form-preview-container">
          <Typography variant="h6" color="text.primary" className="form-preview-title">
            No form selected
          </Typography>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <div className="form-preview-container">
        <Typography variant="h4" gutterBottom className="form-preview-title">
          {currentForm.name}
        </Typography>
        <form onSubmit={handleSubmit}>
          {currentForm.fields.map((field: FormField) => (
            <TextField
              key={field.id}
              label={field.label}
              required={field.required}
              type={field.type}
              value={formValues[field.id] || ''}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange(field.id, e.target.value)}
              fullWidth
              margin="normal"
              error={!!errors[field.id]}
              helperText={errors[field.id]}
              disabled={!!field.derivedFrom}
              className="form-preview-field"
            />
          ))}
          <div className="form-preview-submit">
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
          </div>
        </form>
        <Snackbar
          open={openSnackbar}
          autoHideDuration={3000}
          onClose={() => setOpenSnackbar(false)}
          anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        >
          <Alert severity="success" sx={{ width: '100%' }}>
            {currentForm?.name} has successfully submitted
          </Alert>
        </Snackbar>
      </div>
    </ThemeProvider>
  );
};

export default FormPreview;