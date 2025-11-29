import { createContext, useState } from "react";

// Create the Context
export const DateRangeContext = createContext();

// This is the Provider — it will wrap your components
export const DateRangeProvider = ({ children }) => {
  const [dateRange, setDateRange] = useState({
    startDate: null,
    endDate: null,
  });

  return (
    <DateRangeContext.Provider value={{ dateRange, setDateRange }}>
      {children}
    </DateRangeContext.Provider>
  );
};
