import React from 'react'
import PropTypes from 'prop-types'

import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import Button from '@mui/material/Button'
import Alert from '@mui/material/Alert'
import AlertTitle from '@mui/material/AlertTitle'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

import ChromeIcon from '../icons/Chrome'
import EdgeIcon from '../icons/Edge'
import OperaIcon from '../icons/Opera'
import SettingsIcon from '@mui/icons-material/Settings'

const Home = (props) => {
    return (
        <Grid container spacing={0} direction='column' alignItems='center' justifyContent='center'>
            <Grid item sx={{ width: '100%', maxWidth: '40rem' }}>
                {props.supported() ? (
                    <Box sx={{ textAlign: 'center' }}>
                        <Typography
                            variant='h5'
                            component='h2'
                            sx={{ fontWeight: 400, color: 'rgba(0, 0, 0, 0.87)', mb: 0.5 }}
                        >
                            Serial Terminal
                        </Typography>
                        <Typography variant='body2' sx={{ color: 'rgba(0, 0, 0, 0.54)', mb: 2 }}>
                            Connect to and monitor serial devices directly from your browser.
                        </Typography>

                        <Box
                            sx={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: 1,
                                mb: 2.5,
                            }}
                        >
                            <Button
                                variant='contained'
                                color='primary'
                                size='large'
                                onClick={props.connect}
                                sx={{ px: 4 }}
                            >
                                Connect
                            </Button>

                            <Tooltip title='Settings'>
                                <span>
                                    <Button
                                        aria-label='Settings'
                                        variant='outlined'
                                        color='secondary'
                                        size='large'
                                        onClick={props.openSettings}
                                        sx={{ minWidth: 'auto', px: 1.5 }}
                                    >
                                        <SettingsIcon />
                                    </Button>
                                </span>
                            </Tooltip>
                        </Box>

                        <Alert
                            severity='info'
                            sx={{
                                textAlign: 'left',
                                maxWidth: '28rem',
                                mx: 'auto',
                                backgroundColor: '#ffffff',
                                color: 'rgba(0, 0, 0, 0.87)',
                                borderLeft: '4px solid #ef5552',
                                boxShadow: '0 0.2rem 0.5rem rgba(0, 0, 0, 0.05), 0 0 0.05rem rgba(0, 0, 0, 0.1)',
                                '& .MuiAlert-icon': {
                                    color: '#ef5552',
                                },
                            }}
                        >
                            <AlertTitle sx={{ fontWeight: 700, fontSize: '0.9rem' }}>Quick Start</AlertTitle>
                            1. Click <b>Connect</b>
                            <br />
                            2. Plug in your device &amp; select the serial port
                            <br />
                            3. Monitor output and send commands in the Serial Terminal
                        </Alert>
                    </Box>
                ) : (
                    <Alert
                        severity='warning'
                        sx={{
                            borderLeft: '4px solid #ff9100',
                            boxShadow: '0 0.2rem 0.5rem rgba(0, 0, 0, 0.05), 0 0 0.05rem rgba(0, 0, 0, 0.1)',
                            '& a': {
                                color: '#d32f2f',
                                textDecoration: 'none',
                                '&:hover': {
                                    textDecoration: 'underline',
                                },
                            },
                        }}
                    >
                        <AlertTitle>Your browser doesn&apos;t support Web Serial</AlertTitle>
                        Try using&nbsp;
                        <a href='https://www.google.com/chrome/' target='_blank' rel='noopener noreferrer'>
                            <ChromeIcon fontSize='inherit' /> <b>Chrome</b>
                        </a>
                        ,&nbsp;
                        <a href='https://www.microsoft.com/en-us/edge' target='_blank' rel='noopener noreferrer'>
                            <EdgeIcon fontSize='inherit' /> <b>Edge</b>
                        </a>
                        , or&nbsp;
                        <a href='https://www.opera.com/' target='_blank' rel='noopener noreferrer'>
                            <OperaIcon fontSize='inherit' /> <b>Opera</b>
                        </a>
                        <br />
                        (iOS &amp; Android browsers are not supported)
                        <br />
                        <br />
                        Learn more about&nbsp;
                        <a
                            href='https://developer.mozilla.org/en-US/docs/Web/API/Serial#browser_compatibility'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            browser compatibility
                        </a>
                    </Alert>
                )}
            </Grid>
        </Grid>
    )
}

Home.propTypes = {
    connect: PropTypes.func,
    supported: PropTypes.func,
    openSettings: PropTypes.func,
}

export default Home
