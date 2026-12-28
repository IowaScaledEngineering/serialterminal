import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'
import GlobalStyles from '@mui/material/GlobalStyles'
import { ThemeProvider } from '@mui/material/styles'
import theme from './theme'

ReactDOM.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <GlobalStyles
        styles={{
          body: {
            margin: 0,
            backgroundColor: '#ffffff',
            color: 'rgba(0, 0, 0, 0.87)',
            fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
          },
        }}
      />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
  document.getElementById('root')
);