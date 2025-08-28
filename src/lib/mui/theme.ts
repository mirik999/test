import { createTheme } from '@mui/material/styles';

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    text: {
      primary: '#000000DE',
      secondary: '#00000099',
      disabled: '#00000061'
    },
    primary: {
      main: '#005EB8',
      dark: '#042E61',
      light: '#3E9ED8',
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#9C27B0',
      dark: '#7B1FA2',
      light: '#BA68C8',
      contrastText: '#FFFFFF'
    },
    error: {
      main: '#F44336',
      dark: '#C62828',
      light: '#EF5350',
      contrastText: '#FFFFFF'
    },
    warning: {
      main: '#EF6C00',
      dark: '#E65100',
      light: '#FF9800',
      contrastText: '#FFFFFF'
    },
    info: {
      main: '#1D4D84',
      dark: '#002547',
      light: '#3E9ED8',
      contrastText: '#FFFFFF'
    },
    success: {
      main: '#2E7D32',
      dark: '#1B5E20',
      light: '#4CAF50',
      contrastText: '#FFFFFF'
    },
    action: {
      hover: '#2196F30A',
      selected: '#2196F314',
      focus: '#2196F31F',
      disabled: '#2196F380'
    },
    common: {
      black: '#000000DE',
      white: '#FFFFFF'
    }
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            color: '#3D3D3D !important',
            '-webkit-text-fill-color': '#3D3D3D !important'
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: '#E8E8E8'
            },
            '& .MuiInputBase-input': {
              color: '#3D3D3D !important',
              '-webkit-text-fill-color': '#3D3D3D !important'
            }
          }
        }
      }
    }
  }
});
