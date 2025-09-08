import { Box, Typography, Grid, Card, CardContent, CardMedia, Chip, Stack } from '@mui/material';
import { alpha } from '@mui/material/styles';

const featuredBooks = [
  {
    id: 1,
    title: 'God-Tier Extraction',
    cover: 'https://placehold.co/200x300',
    genre: 'Games',
  },
  {
    id: 2,
    title: 'Steel and Sorrow',
    cover: 'https://placehold.co/200x300',
    genre: 'War',
  },
  {
    id: 3,
    title: 'Divine Sect',
    cover: 'https://placehold.co/200x300',
    genre: 'Eastern',
  },
  {
    id: 4,
    title: 'Apocalyptic Flood',
    cover: 'https://placehold.co/200x300',
    genre: 'Sci-Fi',
  },
];

function FeaturedBooks() {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h5" sx={{ mb: 2, fontWeight: 800, color: 'text.primary' }}>
        Weekly Featured
      </Typography>
      <Grid container spacing={2}>
        {featuredBooks.map((book) => (
          <Grid item xs={6} sm={4} md={3} key={book.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <CardMedia
                component="img"
                image={book.cover}
                alt={book.title}
                sx={{ 
                  aspectRatio: '2/3', 
                  objectFit: 'cover',
                }}
              />
              <CardContent sx={{ flexGrow: 1, p: 1.5 }}>
                <Typography 
                  variant="subtitle2" 
                  noWrap 
                  sx={{ 
                    color: 'text.primary',
                    mb: 1,
                  }}
                >
                  {book.title}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip
                    label={book.genre}
                    size="small"
                    sx={{
                      backgroundColor: (theme) => alpha(theme.palette.primary.main, 0.1),
                      color: 'primary.main',
                      fontSize: '0.75rem',
                      fontWeight: 600,
                    }}
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default FeaturedBooks;