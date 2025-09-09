import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Grid,
  Container,
  Button,
  Chip,
  Rating,
  IconButton,
  Tooltip
} from '@mui/material';
import { AccessTime, Add, Favorite, Share, NewReleases } from '@mui/icons-material';

const newBooks = [
  {
    id: 1,
    title: "The Quantum Paradox",
    author: "Dr. Sarah Chen",
    cover: "https://placehold.co/200x300/673ab7/ffffff?text=New+1",
    releaseDate: "2 days ago",
    rating: 4.7,
    genre: "Science Fiction",
    pages: 342,
    description: "A mind-bending journey through quantum realities.",
    isNew: true
  },
  {
    id: 2,
    title: "Digital Renaissance",
    author: "Marcus Rodriguez",
    cover: "https://placehold.co/200x300/00bcd4/ffffff?text=New+2",
    releaseDate: "1 week ago",
    rating: 4.5,
    genre: "Technology",
    pages: 288,
    description: "How AI is reshaping human creativity.",
    isNew: true
  },
  {
    id: 3,
    title: "The Last Garden",
    author: "Emma Thompson",
    cover: "https://placehold.co/200x300/4caf50/ffffff?text=New+3",
    releaseDate: "3 days ago",
    rating: 4.9,
    genre: "Literary Fiction",
    pages: 415,
    description: "A haunting tale of hope and renewal.",
    isNew: true
  },
  {
    id: 4,
    title: "Neon Dreams",
    author: "Alex Kim",
    cover: "https://placehold.co/200x300/e91e63/ffffff?text=New+4",
    releaseDate: "5 days ago",
    rating: 4.3,
    genre: "Cyberpunk",
    pages: 376,
    description: "A dystopian future where memories are currency.",
    isNew: true
  },
  {
    id: 5,
    title: "The Art of Stillness",
    author: "Priya Sharma",
    cover: "https://placehold.co/200x300/ff9800/ffffff?text=New+5",
    releaseDate: "1 day ago",
    rating: 4.6,
    genre: "Self-Help",
    pages: 256,
    description: "Finding peace in a hyperconnected world.",
    isNew: false
  },
  {
    id: 6,
    title: "Cosmic Drift",
    author: "Commander Rex",
    cover: "https://placehold.co/200x300/2196f3/ffffff?text=New+6",
    releaseDate: "4 days ago",
    rating: 4.4,
    genre: "Space Opera",
    pages: 512,
    description: "An epic journey across the galaxy.",
    isNew: true
  }
];

const NewBooks = () => {
  const [favorites, setFavorites] = useState([]);
  const [readingList, setReadingList] = useState([]);

  const toggleFavorite = (bookId) => {
    setFavorites(prev => 
      prev.includes(bookId) 
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  };

  const addToReadingList = (bookId) => {
    setReadingList(prev => 
      prev.includes(bookId) 
        ? prev.filter(id => id !== bookId)
        : [...prev, bookId]
    );
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <NewReleases sx={{ color: '#ff5722', mr: 1, fontSize: 32 }} />
          <Typography variant="h3" component="h1" fontWeight="bold" color="primary">
            New Releases
          </Typography>
        </Box>
        <Typography variant="h6" color="text.secondary">
          Discover the latest books just hitting the shelves
        </Typography>
      </Box>

      <Grid container spacing={4}>
        {newBooks.map((book) => (
          <Grid item xs={12} sm={6} md={4} key={book.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.3s',
                '&:hover': { transform: 'translateY(-8px)' },
                position: 'relative'
              }}
            >
              {book.isNew && (
                <Chip 
                  label="NEW" 
                  size="small" 
                  color="error" 
                  sx={{ 
                    position: 'absolute', 
                    top: 8, 
                    left: 8, 
                    zIndex: 1 
                  }} 
                />
              )}
              
              <CardMedia
                component="img"
                height="240"
                image={book.cover}
                alt={book.title}
                sx={{ objectFit: 'cover' }}
              />
              
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Chip label={book.genre} size="small" color="primary" variant="outlined" />
                  <Rating value={book.rating} size="small" readOnly precision={0.1} />
                </Box>
                
                <Typography variant="h5" component="h2" gutterBottom fontWeight="bold">
                  {book.title}
                </Typography>
                
                <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                  by {book.author}
                </Typography>

                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.4 }}>
                  {book.description}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <AccessTime sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                  <Typography variant="body2" color="text.secondary">
                    Released {book.releaseDate}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    {book.pages} pages
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                  <Button 
                    variant="contained" 
                    fullWidth
                    startIcon={<Add />}
                    onClick={() => addToReadingList(book.id)}
                    sx={{ 
                      bgcolor: readingList.includes(book.id) ? 'success.main' : 'primary.main',
                      '&:hover': { 
                        bgcolor: readingList.includes(book.id) ? 'success.dark' : 'primary.dark' 
                      }
                    }}
                  >
                    {readingList.includes(book.id) ? 'Added' : 'Add to List'}
                  </Button>
                  
                  <Tooltip title="Add to favorites">
                    <IconButton 
                      onClick={() => toggleFavorite(book.id)}
                      color={favorites.includes(book.id) ? "error" : "default"}
                    >
                      <Favorite />
                    </IconButton>
                  </Tooltip>
                  
                  <Tooltip title="Share">
                    <IconButton>
                      <Share />
                    </IconButton>
                  </Tooltip>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 6, textAlign: 'center' }}>
        <Button 
          variant="outlined" 
          size="large"
          startIcon={<NewReleases />}
          sx={{ 
            borderRadius: 3,
            px: 4,
            py: 1.5,
            fontSize: '1.1rem'
          }}
        >
          Load More New Releases
        </Button>
      </Box>
    </Container>
  );
};

export default NewBooks;