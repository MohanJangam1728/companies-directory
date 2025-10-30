import React from 'react';
import { Card, CardContent, Typography } from '@mui/material';

interface CompanyProps {
  name: string;
  industry: string;
  location: string;
  employees: number;
  founded: number;
  description: string;
}

const CompanyCard: React.FC<CompanyProps> = ({ name, industry, location, employees, founded, description }) => {
  return (
    <Card className="m-4 hover:shadow-lg transition-shadow relative group overflow-hidden">
      <CardContent>
        <Typography variant="h5" component="div" className="mb-2">
          {name}
        </Typography>
        <Typography color="text.secondary" className="mb-1">
          Industry: {industry}
        </Typography>
        <Typography color="text.secondary" className="mb-1">
          Location: {location}
        </Typography>
        <Typography color="text.secondary" className="mb-1">
          Employees: {employees}
        </Typography>
        <Typography color="text.secondary" className="mb-1">
          Founded: {founded}
        </Typography>
      </CardContent>
      
      {/* Overlay description that slides from bottom on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/90 to-cyan-500/90 translate-y-full group-hover:translate-y-0 transition-all duration-300 ease-in-out flex items-center justify-center p-4">
        <Typography variant="body1" className="text-white text-center font-medium">
          {description}
        </Typography>
      </div>
    </Card>
  );
};

export default CompanyCard;
