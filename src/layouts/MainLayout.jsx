import React from 'react';
import { Box, Container, useTheme } from '@mui/material';
import Navbar from '../components/layout/Navbar';
import { motion } from 'framer-motion';

const MainLayout = ({ children }) => {
  const theme = useTheme();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Navbar />
      <Container 
        maxWidth="xl" 
        component={motion.main}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        sx={{ flex: 1, py: { xs: 2, md: 4 } }}
      >
        {children}
      </Container>
    </Box>
  );
};

export default MainLayout;