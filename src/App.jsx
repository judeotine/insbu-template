// Import necessary modules and components
import { BrowserRouter, Route, Routes} from 'react-router-dom'; // Routing components
import './App.css' // Global styles
import NavBar from './components/NavBar.jsx'; // Navigation bar component
import { ThemeProvider } from '@emotion/react'; // Theme provider for styling
import About from './pages/about.jsx'; // About page
import Services from './pages/services.jsx'; // Services page
import Publications from './pages/publications.jsx'; // Publications page
import Contact from './pages/contact.jsx'; // Contact page
import Home from './pages/home.jsx'; // Home page
import theme from './assets/Theme.js'; // Custom theme

function App() {
  return (
    <>
      {/* Provide theme to all child components */}
      <ThemeProvider theme={theme}>
        {/* Set up routing for the application */}
        <BrowserRouter>
          {/* Navigation bar displayed on all pages */}
          <NavBar />
          {/* Define routes for different pages */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </>
  )
}

export default App // Export the App component
