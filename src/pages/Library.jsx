import { Box, Typography, Container } from '@mui/material';

function Library() {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 8 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 700 }}>
          My Library
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Your personal collection of books will appear here.
        </Typography>
      </Box>
    </Container>
  );
}

export default Library;