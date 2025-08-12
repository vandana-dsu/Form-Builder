import React from 'react';
import { AppBar, Toolbar, Button, styled } from '@mui/material';
import { Link } from 'react-router-dom';

const CustomAppBar = styled(AppBar)({
  backgroundColor: 'black',
});

const HoverButtonText = styled('span')({
  transition: 'color 0.3s ease, text-shadow 0.3s ease',
  '&:hover': {
    color: '#90caf9',
    textShadow: '0 0 8px rgba(144, 202, 249, 0.7)',
  },
});

const Navigation: React.FC = () => {
  return (
    <CustomAppBar position="static">
      <Toolbar sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button color="inherit" component={Link} to="/create">
          <HoverButtonText>Form Builder</HoverButtonText>
        </Button>
        <Button color="inherit" component={Link} to="/myforms">
          <HoverButtonText>My Forms</HoverButtonText>
        </Button>
        <Button color="inherit" component={Link} to="/preview">
          <HoverButtonText>Preview</HoverButtonText>
        </Button>
      </Toolbar>
    </CustomAppBar>
  );
};

export default Navigation;
