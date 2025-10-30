import React from 'react';
import { Container, Typography } from '@mui/material';
import { CompanyProvider } from './context/CompanyContext';
import FilterBar from './components/FilterBar';
import CompanyList from './components/CompanyList';


function App() {
  return (
    <CompanyProvider>
      <Container maxWidth="lg">
        <Typography variant="h3" component="h1" className="text-center my-8">
          Companies Directory
        </Typography>
        <FilterBar />
        <CompanyList />
      </Container>
    </CompanyProvider>
  );
}

export default App;
