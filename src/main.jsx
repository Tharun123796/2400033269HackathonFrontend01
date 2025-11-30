import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

// Polished theme for the sustainable living app
const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: '#059669' }, // emerald green
    secondary: { main: '#0ea5a5' }, // teal
    success: { main: '#10b981' },
    background: { default: '#F7FAFC', paper: '#FFFFFF' },
    text: { primary: 'rgba(3,2,19,0.9)' }
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'].join(','),
    h1: { fontWeight: 800 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 }
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true
      },
      styleOverrides: {
        root: { borderRadius: 12, textTransform: 'none', padding: '10px 18px' }
      }
    },
    MuiAppBar: {
      styleOverrides: { root: { borderBottom: '1px solid rgba(0,0,0,0.06)' } }
    }
  }
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <div style={{ width: '100%', margin: 0, padding: 0 }}>
      <App />
    </div>
  </ThemeProvider>
);
