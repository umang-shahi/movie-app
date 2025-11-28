import { useState, useRef, useEffect } from "react";
import CommonFilter from "./filter";
import { Filter } from "lucide-react";
import "./filter.css";

interface FilterDropdownProps {
  onFilterChange: (filters: { genre: string }) => void;
}

const FilterDropdown = ({ onFilterChange }: FilterDropdownProps) => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: any) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div style={{ position: "relative" }} ref={dropdownRef}>
      <button className="filter-button" onClick={() => setOpen(!open)}>
        <Filter size={18} /> Filter
      </button>

      {open && (
        <div className="filter-popup">
          <CommonFilter
            onFilterChange={(filters) => {
              onFilterChange(filters);
              setOpen(false);
            }}
          />
        </div>
      )}
    </div>
  );
};

export default FilterDropdown;
