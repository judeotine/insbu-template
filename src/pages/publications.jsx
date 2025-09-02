import React from "react";
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material';

function Publications() {
    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Publications
            </Typography>
            <Typography variant="body1" paragraph>
                Here you can find our latest publications.
            </Typography>
        </Container>
    );
}

export default Publications;
