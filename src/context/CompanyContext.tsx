import React, { createContext, useState, useContext, ReactNode } from "react";
import companiesData from "../data/companies.json";

interface Company {
  id: number;
  name: string;
  industry: string;
  location: string;
  employees: number;
  founded?: number;
  description: string;
}

type IFilter = {
  search: string;
  industry: string[];
  location: string[];
};

interface CompanyContextType {
  companies: Company[];
  filteredCompanies: Company[];
  filters: IFilter;
  setFilters: (filters: any) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const CompanyProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [filters, setFilters] = useState<IFilter>({
    search: "",
    industry: [],
    location: [],
  });
  const [sortBy, setSortBy] = useState("name");

  const filteredCompanies = companiesData.companies
    .filter((company) => {
      return (
        company.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.industry.length
          ? filters.industry.includes(company.industry)
          : true) &&
        (filters.location.length
          ? filters.location.includes(company.location)
          : true)
      );
    })
    .sort((a, b) => {
      const av = a[sortBy as keyof Company];
      const bv = b[sortBy as keyof Company];

      if (av == null || bv == null) return 0;

      if (typeof av === "number" && typeof bv === "number") {
        return av - bv;
      }

      return String(av).localeCompare(String(bv));
    });

  return (
    <CompanyContext.Provider
      value={{
        companies: companiesData.companies,
        filteredCompanies,
        filters,
        setFilters,
        sortBy,
        setSortBy,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompanyContext = () => {
  const context = useContext(CompanyContext);
  if (!context)
    throw new Error("useCompanyContext must be used within CompanyProvider");
  return context;
};
