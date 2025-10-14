import React, { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Grid,
  Container,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Paper,
  Stepper,
  Step,
  StepLabel,
  Alert
} from '@mui/material';
import { Upload, Description, Category, Publish, AddPhotoAlternate } from '@mui/icons-material';

const PublishingBooks = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [bookData, setBookData] = useState({
    title: '',
    author: '',
    description: '',
    category: '',
    tags: [],
    coverImage: null,
    content: '',
    price: ''
  });

  const categories = [
    'Fiction', 'Non-Fiction', 'Mystery', 'Romance', 'Sci-Fi', 
    'Fantasy', 'Biography', 'Self-Help', 'Technology', 'Business',
    'History', 'Poetry', 'Children', 'Young Adult'
  ];

  const steps = ['Book Details', 'Content & Media', 'Review & Publish'];

  const handleInputChange = (field) => (event) => {
    setBookData({ ...bookData, [field]: event.target.value });
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setBookData({ ...bookData, coverImage: file });
    }
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setActiveStep((prev) => prev - 1);
  };

  const handlePublish = () => {
    // Handle book publishing logic here
    console.log('Publishing book:', bookData);
    alert('Book published successfully!');
  };

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <TextField
                fullWidth
                label="Book Title"
                variant="outlined"
                value={bookData.title}
                onChange={handleInputChange('title')}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Author Name"
                variant="outlined"
                value={bookData.author}
                onChange={handleInputChange('author')}
                sx={{ mb: 2 }}
              />
              <FormControl fullWidth sx={{ mb: 2 }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={bookData.category}
                  onChange={handleInputChange('category')}
                  label="Category"
                >
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <TextField
                fullWidth
                label="Description"
                variant="outlined"
                multiline
                rows={4}
                value={bookData.description}
                onChange={handleInputChange('description')}
                sx={{ mb: 2 }}
              />
              <TextField
                fullWidth
                label="Price ($)"
                variant="outlined"
                type="number"
                value={bookData.price}
                onChange={handleInputChange('price')}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 2,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px dashed',
                  borderColor: 'divider'
                }}
              >
                <AddPhotoAlternate sx={{ fontSize: 48, mb: 2, color: 'text.secondary' }} />
                <Typography variant="h6" gutterBottom>
                  Book Cover
                </Typography>
                <input
                  accept="image/*"
                  type="file"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                  id="cover-upload"
                />
                <label htmlFor="cover-upload">
                  <Button variant="outlined" component="span" startIcon={<Upload />}>
                    Upload Cover
                  </Button>
                </label>
                {bookData.coverImage && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {bookData.coverImage.name}
                  </Typography>
                )}
              </Paper>
            </Grid>
          </Grid>
        );
      case 1:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Book Content"
                variant="outlined"
                multiline
                rows={15}
                placeholder="Paste your book content here..."
                value={bookData.content}
                onChange={handleInputChange('content')}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Tags (comma separated)"
                variant="outlined"
                placeholder="e.g., adventure, mystery, bestseller"
                onChange={(e) => {
                  const tags = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag);
                  setBookData({ ...bookData, tags });
                }}
              />
              <Box sx={{ mt: 1 }}>
                {bookData.tags.map((tag, index) => (
                  <Chip key={index} label={tag} sx={{ mr: 0.5, mb: 0.5 }} />
                ))}
              </Box>
            </Grid>
          </Grid>
        );
      case 2:
        return (
          <Box>
            <Alert severity="info" sx={{ mb: 3 }}>
              Please review your book details before publishing
            </Alert>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Book Summary
                </Typography>
                <Typography><strong>Title:</strong> {bookData.title || 'Not specified'}</Typography>
                <Typography><strong>Author:</strong> {bookData.author || 'Not specified'}</Typography>
                <Typography><strong>Category:</strong> {bookData.category || 'Not specified'}</Typography>
                <Typography><strong>Price:</strong> ${bookData.price || '0'}</Typography>
                <Typography><strong>Description:</strong> {bookData.description || 'No description'}</Typography>
                <Typography><strong>Tags:</strong> {bookData.tags.join(', ') || 'None'}</Typography>
                <Typography><strong>Cover:</strong> {bookData.coverImage ? bookData.coverImage.name : 'No cover uploaded'}</Typography>
              </CardContent>
            </Card>
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Publish Your Book
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Share your story with the world
        </Typography>
      </Box>

      <Card>
        <CardContent>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Box sx={{ mb: 4 }}>
            {renderStepContent(activeStep)}
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
              variant="outlined"
            >
              Back
            </Button>
            <Box>
              {activeStep === steps.length - 1 ? (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handlePublish}
                  startIcon={<Publish />}
                >
                  Publish Book
                </Button>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleNext}
                  startIcon={activeStep === 0 ? <Description /> : <Category />}
                >
                  Next
                </Button>
              )}
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Container>
  );
};

export default PublishingBooks;