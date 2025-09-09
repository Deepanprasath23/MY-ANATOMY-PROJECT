import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { mode, toggleTheme } = useTheme();

  return (
    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton
        onClick={toggleTheme}
        color="inherit"
        sx={{
          '&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
          },
          transition: 'all 0.3s ease',
          transform: mode === 'dark' ? 'rotate(180deg)' : 'rotate(0deg)',
        }}
        aria-label="toggle theme"
      >
        {mode === 'light' ? (
          <Brightness4 sx={{ color: '#ffa726' }} />
        ) : (
          <Brightness7 sx={{ color: '#ffeb3b' }} />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;