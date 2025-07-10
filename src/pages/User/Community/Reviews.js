import React from 'react';
import { Avatar, Box, Typography, Paper, Link } from '@mui/material';

const reviews = [
  {
    name: 'Mike Perry',
    review: 'Aenean pulvinar dui ornare, feugiat lorem non, ultrices justo. Mauris efficitur, mauris in auctor euismod, quam elit ultrices urna, eget eleifend arcu risus id metus. Maecenas ex enim, mattis eu velit vitae, blandit mattis sapien. Sed aliquam leo et semper vestibulum.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnq6BgJ_7JPhwvUKw1MZG4N6J7ifWkeOza0g&s',
  },
  {
    name: 'Linda Hudson',
    review: 'Aenean pulvinar dui ornare, feugiat lorem non, ultrices justo. Mauris efficitur, mauris in auctor euismod, quam elit ultrices urna, eget eleifend arcu risus id metus. Maecenas ex enim, mattis eu velit vitae, blandit mattis sapien. Sed aliquam leo et semper vestibulum.',
    imageUrl: 'https://t4.ftcdn.net/jpg/03/83/80/97/360_F_383809707_Wb3a2lrXqCUDZVp9joaWqK5K9RcGkd96.jpg',
  },
];

const StudentReviews = () => {
  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', p: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Student <strong>reviews</strong>
      </Typography>
      {reviews.map((review, index) => (
        <Paper key={index} sx={{ display: 'flex', p: 3, mb: 4 }}>
          <Avatar src={review.imageUrl} sx={{ width: 80, height: 80, mr: 3 }} />
          <Box>
            <Typography variant="h6" component="div">
              {review.name.toUpperCase()}
            </Typography>
            <Typography variant="body1" component="p" gutterBottom>
              "{review.review}"
            </Typography>
            <Link href="#" underline="hover">
              READ MORE
            </Link>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};

export default StudentReviews;
