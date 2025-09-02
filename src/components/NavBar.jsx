import React from "react";
// Import Material UI components for layout and navigation
import { AppBar, Box, Button, Container, Drawer, IconButton, List, ListItemText, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import QueryStatsIcon from '@mui/icons-material/QueryStats';
import { useState } from 'react';  
import useMediaQuery from "@mui/material/useMediaQuery";   
import { ThemeContext, useTheme } from "@emotion/react";  
import { Link } from "react-router-dom";  
import { ListItemButton } from "@mui/material";
import { ListItem } from "@mui/material";

// NavBar component for site navigation
function NavBar() {
    // State to control mobile drawer visibility
    const [drawerOpen, setDrawerOpen] = useState(false);
    // Get theme for responsive breakpoints
    const theme = useTheme();
    // Detect if screen is mobile size
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    // Function to open/close drawer
    const toggleDrawer = (open) => () => {
        setDrawerOpen(open);
    }
    // Navigation links for drawer and desktop
    const drawerLinks =[
        { text: "Home", to: "/" },
        { text: "About", to: "/about" }, 
        { text: "Publications", to: "/publications" },
        { text: "Services", to: "/services"},
        { text: "Contact", to: "/contact" }
    ]

    // Render the navigation bar and mobile drawer
    return (
        <>
            {/* Top navigation bar */}
            <AppBar position="sticky" color="primary">
                <Container>
                    <Toolbar>
                        {/* Logo/Icon for branding */}
                        <QueryStatsIcon />
                        {/* Site title */}
                        <Typography variant="h5" sx={{ fontFamily: 'sans-serif', flexGrow: 1}}>
                            Burundi Stats
                        </Typography>
                        {/* Show menu icon on mobile screens */}
                        {isMobile && (
                            <IconButton color="inherit" onClick={toggleDrawer(true)}>
                                <MenuIcon />
                            </IconButton>
                        )}
                        {/* Show navigation buttons on desktop screens */}
                        {!isMobile && (
                            <>
                                {/* Navigation button: Home */}
                                <Button color="inherit" component={Link} to="/">
                                    Home
                                </Button>
                                {/* Navigation button: About */}
                                <Button color="inherit" component={Link} to="/about">
                                    About
                                </Button>
                                {/* Navigation button: Publications */}
                                <Button color="inherit" component={Link} to="/publications">
                                    Publications
                                </Button>
                                {/* Navigation button: Services */}
                                <Button color="inherit" component={Link} to="/services">
                                    Services
                                </Button>
                                {/* Navigation button: Contact */}
                                <Button color="inherit" component={Link} to="/contact">
                                    Contact
                                </Button>
                            </>
                        )}
                    </Toolbar>
                </Container>
            </AppBar>
            {/* Drawer for mobile navigation */}
            <Drawer
                anchor="right"
                open={drawerOpen}
                onClose={toggleDrawer(false)}
            >
                {/* Drawer content container */}
                <Box
                    sx={{ width: 250 }}
                    role="presentation"
                    onClick={toggleDrawer(false)}
                    onKeyDown={toggleDrawer(false)}
                >
                    <List>
                        {/* Render navigation links in drawer */}
                        {drawerLinks.map((linkItem, index) => (
                            <ListItem key={index}>
                                {/* Each link is a ListItemButton for navigation */}
                                <ListItemButton
                                    component={Link}
                                    to={linkItem.to}
                                    onClick={toggleDrawer(false)}
                                    aria-label={`Navigate to ${linkItem.text}`}
                                >
                                    {/* Display link text */}
                                    <ListItemText primary={linkItem.text} />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    )
}
export default NavBar;
