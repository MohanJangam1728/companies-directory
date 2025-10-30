import React, { useState } from "react";
import { Grid, CircularProgress, Typography } from "@mui/material";
import InfiniteScroll from "react-infinite-scroll-component";
import CompanyCard from "./CompanyCard";
import { useCompanyContext } from "../context/CompanyContext";

const CompanyList: React.FC = () => {
  const { filteredCompanies } = useCompanyContext();
  const [displayCount, setDisplayCount] = useState(10);

  const fetchMoreData = () => {
    setTimeout(() => {
      setDisplayCount((prev) => prev + 10);
    }, 500);
  };

  return (
    <InfiniteScroll
      endMessage={
        <Typography
          variant="h6"
          className="text-center text-gray-500 font-semibold py-6"
        >
          🎉 Yay! You have seen it all
        </Typography>
      }
      dataLength={displayCount}
      next={fetchMoreData}
      hasMore={displayCount < filteredCompanies.length}
      loader={
        <div className="flex justify-center my-4">
          <CircularProgress />
        </div>
      }
    >
      <Grid container spacing={3} className="p-4">
        {filteredCompanies.slice(0, displayCount).map((company) => (
          <Grid item xs={12} sm={6} md={4} key={company.id}>
            <CompanyCard {...company} founded={company.founded || 0} />
          </Grid>
        ))}
      </Grid>
    </InfiniteScroll>
  );
};

export default CompanyList;
