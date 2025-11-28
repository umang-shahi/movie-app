import React, { useState, useRef, useEffect } from "react";
import { Search } from "lucide-react";
import "./search.css";

interface SearchBoxProps {
  value: string;
  onChange: (query: string) => void;
}

const SearchBox: React.FC<SearchBoxProps> = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  return (
    <div className="search-container" ref={containerRef}>
      {!isOpen && (
        <button className="search-icon-btn" onClick={() => setIsOpen(true)}>
          <Search size={22} />
        </button>
      )}

      {isOpen && (
        <form className="search-form open" onSubmit={(e) => e.preventDefault()}>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search..."
          />
        </form>
      )}
    </div>
  );
};

export default SearchBox;
