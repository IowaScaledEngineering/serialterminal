import React from 'react'
import PropTypes from 'prop-types'

import Box from '@mui/material/Box'
import Link from '@mui/material/Link'
import Typography from '@mui/material/Typography'

import version from '../version.js'

const footerLinkSx = {
    color: 'rgba(255, 255, 255, 0.72)',
    '&:hover': {
        color: '#ffffff',
    },
}

const Footer = (props) => {
    return (
        <Box
            component='footer'
            sx={{
                ...props.sx,
                marginTop: 'auto',
                backgroundColor: '#1a1a1a',
                color: 'rgba(255, 255, 255, 0.5)',
                py: 1.75,
                px: 2,
            }}
        >
            <Box
                sx={{
                    maxWidth: '61rem',
                    mx: 'auto',
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 1,
                }}
            >
                <Typography variant='caption' sx={{ color: 'rgba(255, 255, 255, 0.72)', fontSize: '0.78rem' }}>
                    <Link
                        href='https://www.iascaled.com/'
                        target='_blank'
                        rel='noopener noreferrer'
                        underline='hover'
                        sx={footerLinkSx}
                    >
                        Iowa Scaled Engineering
                    </Link>
                    {' · '}
                    <Link
                        href='https://docs.iascaled.com/'
                        target='_blank'
                        rel='noopener noreferrer'
                        underline='hover'
                        sx={footerLinkSx}
                    >
                        Documentation Library
                    </Link>
                </Typography>

                <Typography variant='caption' sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.78rem' }}>
                    Based on Web Serial Terminal by{' '}
                    <Link
                        href='https://spacehuhn.com'
                        target='_blank'
                        rel='noopener noreferrer'
                        underline='hover'
                        sx={footerLinkSx}
                    >
                        Spacehuhn
                    </Link>
                    {' · '}
                    <Link
                        href='https://github.com/spacehuhntech/serial'
                        target='_blank'
                        rel='noopener noreferrer'
                        underline='hover'
                        sx={footerLinkSx}
                    >
                        GitHub
                    </Link>
                    {' · '}
                    <Link
                        href='https://github.com/spacehuhntech/serial'
                        target='_blank'
                        rel='noopener noreferrer'
                        underline='hover'
                        sx={footerLinkSx}
                    >
                        {version.name}
                    </Link>
                </Typography>
            </Box>
        </Box>
    )
}

Footer.propTypes = {
    sx: PropTypes.object,
}

export default Footer
