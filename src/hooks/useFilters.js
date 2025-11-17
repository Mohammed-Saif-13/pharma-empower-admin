import { useState, useMemo } from "react";

export const useFilters = (data, filterKeys = []) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState(
    filterKeys.reduce((acc, key) => ({ ...acc, [key]: "all" }), {})
  );

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const removeFilter = (key) => {
    setFilters((prev) => ({ ...prev, [key]: "all" }));
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setFilters(filterKeys.reduce((acc, key) => ({ ...acc, [key]: "all" }), {}));
  };

  const filteredData = useMemo(() => {
    let result = data;

    // Apply filters
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== "all") {
        result = result.filter((item) => item[key] === value);
      }
    });

    // Apply search
    if (searchQuery) {
      result = result.filter((item) =>
        Object.values(item).some((val) =>
          String(val).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }

    return result;
  }, [data, filters, searchQuery]);

  const hasActiveFilters =
    searchQuery !== "" || Object.values(filters).some((val) => val !== "all");

  return {
    searchQuery,
    setSearchQuery,
    filters,
    updateFilter,
    removeFilter,
    clearAllFilters,
    filteredData,
    hasActiveFilters,
  };
};
