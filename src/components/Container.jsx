import React from 'react';
import MuiContainer from '@mui/material/Container';

export function Container({ children, className = '', sx = {} }) {
  return (
    <MuiContainer
      maxWidth={false}
      disableGutters
      sx={{ maxWidth: 1200, width: '100%', mx: 'auto', px: { xs: 2, sm: 3, lg: 4 }, ...sx }}
      className={className}
    >
      {children}
    </MuiContainer>
  );
}
