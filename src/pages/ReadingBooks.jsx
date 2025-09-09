import React from 'react';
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
  Rating
} from '@mui/material';
import { AccessTime, Visibility, Bookmark, Bolt } from '@mui/icons-material';

const recentlyReadBooks = [
  {
    id: 4,
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://placehold.co/200x300/9c27b0/ffffff?text=Recent+1",
    progress: 85,
    rating: 4.6,
    lastRead: "30 minutes ago",
    category: "Fiction"
  },
  {
    id: 5,
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://placehold.co/200x300/e91e63/ffffff?text=Recent+2",
    progress: 60,
    rating: 4.9,
    lastRead: "1 hour ago",
    category: "Self-Help"
  }
];

const mockBooks = [
  {
    id: 1,
    title: "The Great Adventure",
    author: "John Smith",
    cover: "https://placehold.co/200x300/4caf50/ffffff?text=Book+1",
    progress: 75,
    rating: 4.5,
    lastRead: "2 hours ago",
    category: "Adventure"
  },
  {
    id: 2,
    title: "Mystery of the Lost Island",
    author: "Jane Doe",
    cover: "https://placehold.co/200x300/2196f3/ffffff?text=Book+2",
    progress: 30,
    rating: 4.2,
    lastRead: "1 day ago",
    category: "Mystery"
  },
  {
    id: 3,
    title: "Future Technology",
    author: "Alan Turing",
    cover: "https://placehold.co/200x300/ff9800/ffffff?text=Book+3",
    progress: 100,
    rating: 4.8,
    lastRead: "3 days ago",
    category: "Technology"
  }
];

const ReadingBooks = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          My Reading List
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Continue your reading journey from where you left off
        </Typography>
      </Box>

      <Box sx={{ mb: 6 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Bolt sx={{ color: '#ff9800', mr: 1 }} />
          <Typography variant="h5" component="h2" fontWeight="bold">
            Recently Read
          </Typography>
        </Box>
        
        <Grid container spacing={3}>
          {recentlyReadBooks.map((book) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={book.id}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  transition: 'transform 0.2s',
                  '&:hover': { transform: 'translateY(-4px)' },
                  border: '2px solid #ff9800',
                  borderRadius: 2
                }}
              >
                <CardMedia
                  component="img"
                  height="160"
                  image={book.cover}
                  alt={book.title}
                />
                <CardContent sx={{ flexGrow: 1, p: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                    <Chip label={book.category} size="small" color="warning" />
                    <Rating value={book.rating} size="small" readOnly />
                  </Box>
                  
                  <Typography variant="h6" component="h3" gutterBottom sx={{ fontSize: '1.1rem' }}>
                    {book.title}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontSize: '0.9rem' }}>
                    by {book.author}
                  </Typography>

                  <Box sx={{ mt: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <AccessTime sx={{ fontSize: 14, mr: 1 }} />
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem' }}>
                        {book.lastRead}
                      </Typography>
                    </Box>
                    
                    <Box sx={{ mb: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                        <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>Progress</Typography>
                        <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>{book.progress}%</Typography>
                      </Box>
                      <Box sx={{ 
                        width: '100%', 
                        height: 3, 
                        bgcolor: 'grey.200', 
                        borderRadius: 2,
                        overflow: 'hidden'
                      }}>
                        <Box 
                          sx={{ 
                            width: `${book.progress}%`, 
                            height: '100%', 
                            bgcolor: '#ff9800' 
                          }} 
                        />
                      </Box>
                    </Box>

                    <Button 
                      variant="contained" 
                      fullWidth 
                      size="small"
                      startIcon={<Visibility />}
                      sx={{ 
                        mt: 1, 
                        fontSize: '0.8rem',
                        bgcolor: '#ff9800',
                        '&:hover': { bgcolor: '#f57c00' }
                      }}
                    >
                      {book.progress === 100 ? 'Read Again' : 'Continue'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" sx={{ mb: 3 }}>
        All Books
      </Typography>

      <Grid container spacing={4}>
        {mockBooks.map((book) => (
          <Grid item xs={12} sm={6} md={4} key={book.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'transform 0.2s',
                '&:hover': { transform: 'translateY(-4px)' }
              }}
            >
              <CardMedia
                component="img"
                height="220"
                image={book.cover}
                alt={book.title}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                  <Chip label={book.category} size="small" color="primary" />
                  <Rating value={book.rating} size="small" readOnly />
                </Box>
                
                <Typography variant="h6" component="h2" gutterBottom>
                  {book.title}
                </Typography>
                
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  by {book.author}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <AccessTime sx={{ fontSize: 16, mr: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      Last read: {book.lastRead}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">Progress</Typography>
                      <Typography variant="body2">{book.progress}%</Typography>
                    </Box>
                    <Box sx={{ 
                      width: '100%', 
                      height: 4, 
                      bgcolor: 'grey.200', 
                      borderRadius: 2,
                      overflow: 'hidden'
                    }}>
                      <Box 
                        sx={{ 
                          width: `${book.progress}%`, 
                          height: '100%', 
                          bgcolor: 'primary.main' 
                        }} 
                      />
                    </Box>
                  </Box>

                  <Button 
                    variant="contained" 
                    fullWidth 
                    startIcon={<Visibility />}
                    sx={{ mt: 1 }}
                  >
                    {book.progress === 100 ? 'Read Again' : 'Continue Reading'}
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Button 
          variant="outlined" 
          size="large"
          startIcon={<Bookmark />}
          sx={{ borderRadius: 3 }}
        >
          Browse More Books
        </Button>
      </Box>
    </Container>
  );
};

export default ReadingBooks;