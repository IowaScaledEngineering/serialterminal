import React from 'react'
import PropTypes from 'prop-types'

import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Tooltip from '@mui/material/Tooltip'
import AddBoxIcon from '@mui/icons-material/AddBox'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'

const Header = (props) => {
    return (
        <AppBar
            position='sticky'
            elevation={0}
            sx={{
                ...props.sx,
                backgroundColor: '#ef5552',
                color: '#ffffff',
                boxShadow: '0 0 0.2rem rgba(0, 0, 0, 0.1), 0 0.2rem 0.4rem rgba(0, 0, 0, 0.2)',
            }}
        >
            <Toolbar
                sx={{
                    width: '100%',
                    maxWidth: '61rem',
                    mx: 'auto',
                    boxSizing: 'border-box',
                    minHeight: { xs: 52, sm: 56 },
                }}
            >
                <Box
                    component='a'
                    href='https://docs.iascaled.com'
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Iowa Scaled Engineering Documentation'
                    sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        mr: 1.5,
                        transition: 'opacity 0.25s',
                        '&:hover': { opacity: 0.75 },
                    }}
                >
                    <Box
                        component='img'
                        src='./ise-logo-white.png'
                        alt='Iowa Scaled Engineering'
                        sx={{
                            height: '1.6rem',
                            width: 'auto',
                            display: 'block',
                        }}
                    />
                </Box>

                <Typography
                    variant='h6'
                    component='h1'
                    sx={{
                        flexGrow: 1,
                        minWidth: 0,
                        fontFamily: 'Roboto, Helvetica, Arial, sans-serif',
                        fontSize: '1.05rem',
                        fontWeight: 700,
                        letterSpacing: '0.01em',
                        display: 'flex',
                        alignItems: 'baseline',
                        gap: 1,
                    }}
                >
                    <Box
                        component='span'
                        sx={{
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        Iowa Scaled Engineering
                    </Box>
                    <Box
                        component='span'
                        sx={{
                            fontWeight: 400,
                            fontSize: '0.9rem',
                            opacity: 0.85,
                            flexShrink: 0,
                            whiteSpace: 'nowrap',
                            display: { xs: 'none', sm: 'inline' },
                        }}
                    >
                        Serial Terminal
                    </Box>
                </Typography>

                <Button
                    sx={{
                        color: '#ffffff',
                        opacity: 0.9,
                        flexShrink: 0,
                        whiteSpace: 'nowrap',
                        '&:hover': { opacity: 1, backgroundColor: 'rgba(255, 255, 255, 0.12)' },
                    }}
                    href='https://docs.iascaled.com'
                    target='_blank'
                    rel='noopener noreferrer'
                    endIcon={<OpenInNewIcon fontSize='small' />}
                >
                    Docs
                </Button>

                <Tooltip title='Open new terminal window'>
                    <Button
                        aria-label='Open new terminal window'
                        sx={{
                            color: '#ffffff',
                            opacity: 0.9,
                            minWidth: 'auto',
                            px: 1.25,
                            flexShrink: 0,
                            '&:hover': { opacity: 1, backgroundColor: 'rgba(255, 255, 255, 0.12)' },
                        }}
                        target='_blank'
                        rel='noopener noreferrer'
                        href='#'
                    >
                        <AddBoxIcon fontSize='small' />
                    </Button>
                </Tooltip>
            </Toolbar>
        </AppBar>
    )
}

Header.propTypes = {
    sx: PropTypes.object,
}

export default Header
