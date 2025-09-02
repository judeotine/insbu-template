import React from "react";
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material';

function Home() {
    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Welcome to Our Website
            </Typography>
            <Typography variant="body1" paragraph>
                This is the home page where you can find the latest updates and information.
            </Typography>
        </Container>
    );
}

export default Home;
