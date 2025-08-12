import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navigation from './components/Navigation';
import FormBuilder from './components/FormBuilder/FormBuilder';
import FormPreview from './components/FormPreview/FormPreview';
import MyForms from './components/MyForms/MyForms';
import { Box } from '@mui/material';
import './animations.css';

const App = () => {
  return (
    <Router>
      <Box sx={{ backgroundColor: 'black', minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
        <Navigation />
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 2 }}>
          <Routes>
            <Route path="/create" element={<FormBuilder />} />
            <Route path="/preview" element={<FormPreview />} />
            <Route path="/myforms" element={<MyForms />} />
            <Route path="/" element={<FormBuilder />} />
          </Routes>
        </Box>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
        <div className="geometric-shape"></div>
      </Box>
    </Router>
  );
};

export default App;
