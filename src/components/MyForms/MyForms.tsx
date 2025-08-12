import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { ListItemButton, ListItemText, Typography, Box, IconButton, Snackbar, Alert } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { RootState } from '../../store';
import { loadForms, deleteForm, setCurrentForm } from '../../store/formSlice';
import { Form } from '../../types/form';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import '../../index.css';

// Define a dark theme
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#90caf9',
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

const MyForms: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const forms = useSelector((state: RootState) => state.form.forms);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [deletedFormName, setDeletedFormName] = useState('');

  useEffect(() => {
    const savedForms = localStorage.getItem('forms');
    if (savedForms) {
      try {
        const parsedForms = JSON.parse(savedForms);
        dispatch(loadForms(parsedForms));
      } catch (error) {
        console.error('Failed to parse forms from localStorage:', error);
      }
    }
  }, [dispatch]);

  const handleFormClick = (form: Form) => {
    dispatch(setCurrentForm(form));
    navigate('/preview');
  };

  const handleDeleteForm = (formId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    const formToDelete = forms.find((f) => f.id === formId);
    if (formToDelete) {
      setDeletedFormName(formToDelete.name);
      setOpenSnackbar(true);
    }
    dispatch(deleteForm(formId));
    const updatedForms = forms.filter((f) => f.id !== formId);
    localStorage.setItem('forms', JSON.stringify(updatedForms));
  };

  return (
    <ThemeProvider theme={darkTheme}>
      {(!forms || forms.length === 0) ? (
        <div className="form-preview-container">
          <Typography variant="h6" color="text.primary" className="form-preview-title">
            No forms found</Typography>
        </div>
      ) : (
        <div className="myforms-container">
          <Typography variant="h4" gutterBottom className="myforms-title">
            My Forms
          </Typography>
          <div className="myforms-list-box">
            {forms.map((form) => (
              <div key={form.id} style={{ width: '100%', maxWidth: '1500px', margin: 'auto', marginBottom: '16px' }}>
                <ListItemButton
                  onClick={() => handleFormClick(form)}
                  className="myforms-list-item"
                >
                  <ListItemText
                    primary={form.name}
                    secondary={`Created: ${new Date(form.createdAt).toLocaleDateString()}`}
                    primaryTypographyProps={{ style: { color: '#ffffff' } }}
                    secondaryTypographyProps={{ style: { color: '#b0bec5' } }}
                  />
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <IconButton
                      edge="end"
                      aria-label="delete"
                      onClick={(e) => handleDeleteForm(form.id, e)}
                      style={{ color: '#b0bec5' }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Box>
                </ListItemButton>
                <div className="myforms-list-item-details">
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" sx={{ width: '100%' }}>
          {deletedFormName} has been deleted
        </Alert>
      </Snackbar>
    </ThemeProvider>
  );
}

export default MyForms;