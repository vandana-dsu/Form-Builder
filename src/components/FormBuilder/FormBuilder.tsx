import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addForm } from '../../store/formSlice';
import { FormField, Form, ValidationRule } from '../../types/form';
import {
  TextField,
  Button,
  Box,
  Typography,
  MenuItem,
  Checkbox,
  FormControlLabel,
  IconButton,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import MuiAlert, { AlertProps } from '@mui/material/Alert';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import '../../index.css';

// Define a dark theme
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
    },
    secondary: {
      main: '#f48fb1',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b0bec5',
    },
  },
});

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(props, ref) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});

const fieldTypes = [
  { value: 'text', label: 'Text' },
  { value: 'number', label: 'Number' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'select', label: 'Select' },
  { value: 'radio', label: 'Radio' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'date', label: 'Date' },
];

const validationRules = [
  { value: 'notEmpty', label: 'Not Empty' },
  { value: 'minLength', label: 'Minimum Length' },
  { value: 'maxLength', label: 'Maximum Length' },
  { value: 'email', label: 'Email Format' },
  { value: 'customPassword', label: 'Custom Password Rule' },
];

const FormBuilder: React.FC = () => {
  const dispatch = useDispatch();
  const [formName, setFormName] = useState('');
  const [fields, setFields] = useState<FormField[]>([]);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [savedFormName, setSavedFormName] = useState('');

  const handleAddField = () => {
    const newField: FormField = {
      id: Date.now().toString(),
      type: 'text',
      label: '',
      required: false,
      defaultValue: '',
      validationRules: [],
      isDerived: false,
      derivedFrom: [],
      derivedFormula: '',
    };
    setFields([...fields, newField]);
  };

  const handleFieldChange = (id: string, key: keyof FormField, value: any) => {
    setFields(fields.map((field) => (field.id === id ? { ...field, [key]: value } : field)));
  };

  const handleDeleteField = (id: string) => {
    setFields(fields.filter((field) => field.id !== id));
  };

  const moveField = (index: number, direction: 'up' | 'down') => {
    const newFields = [...fields];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= fields.length) return;
    [newFields[index], newFields[targetIndex]] = [newFields[targetIndex], newFields[index]];
    setFields(newFields);
  };

  const handleSaveForm = () => {
    if (!formName.trim()) {
      setShowSaveDialog(true);
      return;
    }
    const form: Form = {
      id: Date.now().toString(),
      name: formName,
      createdAt: new Date().toISOString(),
      fields,
    };
    dispatch(addForm(form));
    localStorage.setItem(
      'forms',
      JSON.stringify([...JSON.parse(localStorage.getItem('forms') || '[]'), form])
    );
    setSavedFormName(formName);
    setFields([]);
    setFormName('');
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Box
        sx={{
          p: 3,
          maxWidth: '800px',
          margin: 'auto',
          backgroundColor: 'background.paper',
          borderRadius: '16px',
        }}
      >
        <Typography variant="h4" gutterBottom sx={{ textAlign: 'center', color: 'text.primary' }}>
          Form Builder
        </Typography>

        <TextField
          label="Form Name"
          value={formName}
          onChange={(e) => setFormName(e.target.value)}
          fullWidth
          margin="normal"
          InputLabelProps={{ style: { color: '#90caf9' } }}
          InputProps={{ style: { color: 'white' } }}
        />

        <Button onClick={handleAddField} variant="contained" color="primary" sx={{ mb: 2 }}>
          Add Field
        </Button>

        {fields.map((field, idx) => (
          <Box
            key={field.id}
            sx={{
              mb: 2,
              p: 2,
              border: '1px solid #424242',
              borderRadius: '4px',
              backgroundColor: 'background.default',
            }}
          >
            {/* Field Header with Move/Delete */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6" color="text.primary">
                {field.label || 'New Field'}
              </Typography>
              <Box>
                <IconButton
                  onClick={() => moveField(idx, 'up')}
                  disabled={idx === 0}
                  sx={{ color: 'text.secondary' }}
                >
                  <ArrowUpwardIcon />
                </IconButton>
                <IconButton
                  onClick={() => moveField(idx, 'down')}
                  disabled={idx === fields.length - 1}
                  sx={{ color: 'text.secondary' }}
                >
                  <ArrowDownwardIcon />
                </IconButton>
                <IconButton
                  onClick={() => handleDeleteField(field.id)}
                  sx={{ color: 'text.secondary' }}
                >
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Box>

            {/* Field Type */}
            <TextField
              select
              label="Field Type"
              value={field.type}
              onChange={(e) => handleFieldChange(field.id, 'type', e.target.value)}
              fullWidth
              margin="normal"
              InputLabelProps={{ style: { color: '#90caf9' } }}
            >
              {fieldTypes.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>

            {/* Label */}
            <TextField
              label="Label"
              value={field.label}
              onChange={(e) => handleFieldChange(field.id, 'label', e.target.value)}
              fullWidth
              margin="normal"
              InputLabelProps={{ style: { color: '#90caf9' } }}
            />

            {/* Default Value */}
            <TextField
              label="Default Value"
              value={field.defaultValue}
              onChange={(e) => handleFieldChange(field.id, 'defaultValue', e.target.value)}
              fullWidth
              margin="normal"
              InputLabelProps={{ style: { color: '#90caf9' } }}
            />

            {/* Required Checkbox */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={field.required}
                  onChange={(e) => handleFieldChange(field.id, 'required', e.target.checked)}
                  sx={{ color: 'text.secondary' }}
                />
              }
              label={<Typography color="text.secondary">Required</Typography>}
            />

            {/* Derived Checkbox */}
            <FormControlLabel
              control={
                <Checkbox
                  checked={!!field.isDerived}
                  onChange={(e) => handleFieldChange(field.id, 'isDerived', e.target.checked)}
                  sx={{ color: 'text.secondary' }}
                />
              }
              label={<Typography color="text.secondary">Derived Field</Typography>}
            />

            {/* Derived Formula */}
            {field.isDerived && (
              <TextField
                label="Derived Formula/Logic"
                value={field.derivedFormula}
                onChange={(e) => handleFieldChange(field.id, 'derivedFormula', e.target.value)}
                fullWidth
                margin="normal"
                helperText="Define formula or logic for derived field"
                InputLabelProps={{ style: { color: '#90caf9' } }}
              />
            )}

            {/* Validation Rule (Single Select like Field Type) */}
            <TextField
              select
              label="Validation Rule"
              value={field.validationRules[0]?.type || ''}
              onChange={(e) => {
                const ruleType = e.target.value as ValidationRule['type'];
                handleFieldChange(
                  field.id,
                  'validationRules',
                  ruleType ? [{ type: ruleType }] : []
                );
              }}
              fullWidth
              margin="normal"
              InputLabelProps={{ style: { color: '#90caf9' } }}
            >
              {validationRules.map((rule) => (
                <MenuItem key={rule.value} value={rule.value}>
                  {rule.label}
                </MenuItem>
              ))}
            </TextField>

            <Divider sx={{ my: 2, backgroundColor: '#424242' }} />
          </Box>
        ))}

        <Button onClick={handleSaveForm} variant="contained" color="secondary" fullWidth>
          Save
        </Button>

        {/* Save Dialog */}
        <Dialog open={showSaveDialog} onClose={() => setShowSaveDialog(false)}>
          <DialogTitle>Form Name Required</DialogTitle>
          <DialogContent>
            <Typography color="text.secondary">
              Please enter a form name before saving.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setShowSaveDialog(false)} color="primary">
              OK
            </Button>
          </DialogActions>
        </Dialog>

        {/* Success Snackbar */}
        <Snackbar open={snackbarOpen} autoHideDuration={6000} onClose={handleCloseSnackbar}>
          <Alert
            onClose={handleCloseSnackbar}
            severity="success"
            sx={{ width: '100%', backgroundColor: '#4caf50', color: 'white' }}
          >
            Form "{savedFormName}" saved successfully!
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
};

export default FormBuilder;
