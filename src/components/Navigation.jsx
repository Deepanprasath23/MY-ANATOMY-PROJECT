import { Paper, BottomNavigation, BottomNavigationAction, Menu, MenuItem } from '@mui/material';
import {
  LocalLibrary as LibraryIcon,
  Star as FeaturedIcon,
  Explore as ExploreIcon,
  Person as ProfileIcon
} from '@mui/icons-material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navigation() {
  const [value, setValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const handleChange = (event, newValue) => {
    if (newValue === 3) {
      setAnchorEl(event.currentTarget);
    } else {
      setValue(newValue);
      switch (newValue) {
        case 0:
          navigate('/library');
          break;
        case 1:
          navigate('/');
          break;
        case 2:
          navigate('/explore');
          break;
        default:
          break;
      }
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleClose();
    await signOut();
    navigate('/login');
  };

  return (
    <>
      <Paper 
      sx={{ 
        position: 'fixed', 
        bottom: 0, 
        left: 0, 
        right: 0,
        borderRadius: '12px 12px 0 0',
        overflow: 'hidden',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.1)',
      }} 
      elevation={3}
    >
      <BottomNavigation
        value={value}
        onChange={handleChange}
        showLabels
        sx={{
          '& .MuiBottomNavigationAction-root': {
            color: 'text.secondary',
            '&.Mui-selected': {
              color: 'primary.main',
            },
          },
        }}
      >
        <BottomNavigationAction 
          label="Library" 
          icon={<LibraryIcon />} 
          sx={{ 
            minWidth: 'auto',
            padding: '6px 0',
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
            },
          }} 
        />
        <BottomNavigationAction 
          label="Featured" 
          icon={<FeaturedIcon />} 
          sx={{ 
            minWidth: 'auto',
            padding: '6px 0',
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
            },
          }} 
        />
        <BottomNavigationAction 
          label="Explore" 
          icon={<ExploreIcon />} 
          sx={{ 
            minWidth: 'auto',
            padding: '6px 0',
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
            },
          }} 
        />
        <BottomNavigationAction 
          label="Profile" 
          icon={<ProfileIcon />} 
          sx={{ 
            minWidth: 'auto',
            padding: '6px 0',
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.75rem',
            },
          }} 
        />
      </BottomNavigation>
    </Paper>
    <Menu
      anchorEl={anchorEl}
      open={Boolean(anchorEl)}
      onClose={handleClose}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'center',
      }}
      transformOrigin={{
        vertical: 'bottom',
        horizontal: 'center',
      }}
    >
      <MenuItem onClick={handleLogout}>Logout</MenuItem>
    </Menu>
    </>
  );
}

export default Navigation;