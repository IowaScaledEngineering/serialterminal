import { createTheme } from '@mui/material/styles'

// Color palette matched to docs.iascaled.com (Material for MkDocs, primary & accent: red)
const theme = createTheme({
    palette: {
        primary: {
            main: '#ef5552',
            light: '#e57171',
            dark: '#e53734',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#424242',
            light: '#6d6d6d',
            dark: '#1b1b1b',
            contrastText: '#ffffff',
        },
        background: {
            default: '#ffffff',
            paper: '#ffffff',
        },
        text: {
            primary: 'rgba(0, 0, 0, 0.87)',
            secondary: 'rgba(0, 0, 0, 0.54)',
        },
    },
    typography: {
        fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
        button: {
            textTransform: 'none',
            fontWeight: 500,
        },
    },
    shape: {
        borderRadius: 4,
    },
    components: {
        MuiLink: {
            styleOverrides: {
                root: {
                    color: '#ef5552',
                    '&:hover': {
                        color: '#ff1947',
                    },
                },
            },
        },
    },
})

export default theme
