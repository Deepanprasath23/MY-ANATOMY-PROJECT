import { Box, CssBaseline } from '@mui/material';
import Header from './components/Header';
import Navigation from './components/Navigation';
import FeaturedBooks from './components/FeaturedBooks';
import Login from './components/Login';
import Library from './pages/Library';
import Explore from './pages/Explore';
import ReadingBooks from './pages/ReadingBooks';
import PublishingBooks from './pages/PublishingBooks';
import NewBooks from './pages/NewBooks';
import { useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Navigate, Route, Routes } from 'react-router-dom';

function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return null;
  }

  return (
    <ThemeProvider>
      <CssBaseline />
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
        <Route
          path="/*"
          element={
            user ? (
              <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
                <Header />
                <Box component="main" sx={{ flexGrow: 1, p: 2 }}>
                  <Routes>
                    <Route path="/" element={<FeaturedBooks />} />
                    <Route path="/library" element={<Library />} />
                    <Route path="/explore" element={<Explore />} />
                    <Route path="/reading" element={<ReadingBooks />} />
          <Route path="/publish" element={<PublishingBooks />} />
          <Route path="/new-books" element={<NewBooks />} />
                  </Routes>
                </Box>
                <Navigation />
              </Box>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
