import React from "react";
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Checkbox,
  Button,
} from "@mui/material";
import { useCompanyContext } from "../context/CompanyContext";

const FilterBar: React.FC = () => {
  const [showFilters, setShowFilters] = React.useState(true);
  const { companies, filters, setFilters, sortBy, setSortBy } =
    useCompanyContext();

  const industries = Array.from(
    new Set(companies.map((company) => company.industry))
  );
  const locations = Array.from(
    new Set(companies.map((company) => company.location))
  );

  return (
    <div className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3">
        <Button sx={{ display: { xs: "inline-flex", sm: "none" } }} onClick={() => setShowFilters((prev) => !prev)}>
          Show Filters
        </Button>
        <div
          className={`${
            showFilters ? "block" : "hidden"
          } grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center`}
        >
          <TextField
            label="Search"
            variant="outlined"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            fullWidth
            size="small"
          />

          <FormControl fullWidth size="small">
            <InputLabel>Industry</InputLabel>
            <Select
              value={filters.industry}
              renderValue={(selected: string[]) => selected.join(", ")}
              multiple
              label="Industry"
              onChange={(e) => {
                const updatedIndustries = [...(e.target.value as string[])];
                setFilters(() => {
                  return {
                    ...filters,
                    industry: updatedIndustries,
                  };
                });
              }}
            >
              {industries.map((industry) => (
                <MenuItem key={industry} value={industry}>
                  <Checkbox checked={filters.industry.includes(industry)} />
                  {industry}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>Location</InputLabel>
            <Select
              value={filters.location}
              renderValue={(selected: string[]) => selected.join(", ")}
              multiple
              label="Location"
              onChange={(e) => {
                const updatedIndustries = [...(e.target.value as string[])];
                setFilters(() => {
                  return {
                    ...filters,
                    location: updatedIndustries,
                  };
                });
              }}
            >
              {locations.map((location) => (
                <MenuItem key={location} value={location}>
                  <Checkbox checked={filters.location.includes(location)} />
                  {location}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth size="small">
            <InputLabel>Sort By</InputLabel>
            <Select
              value={sortBy}
              label="Sort By"
              onChange={(e) => setSortBy(e.target.value)}
            >
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="founded">Founded Year</MenuItem>
              <MenuItem value="employees">Employees</MenuItem>
            </Select>
          </FormControl>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
