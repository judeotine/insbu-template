import React from "react";
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material';

function Contact() {
    return (
        <Container>
            <Typography variant="h4" gutterBottom>
                Contact Us
            </Typography>
            <Typography variant="body1" paragraph>
                If you have any questions, feel free to reach out!
            </Typography>
        </Container>
    );
}

export default Contact;
