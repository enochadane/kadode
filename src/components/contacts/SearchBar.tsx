"use client";

import React, { useState } from "react";
import { Search, X, ArrowLeft } from "lucide-react";

interface SearchBarProps {
  onClose: Function;
  searchQuery: string;
  setSearchQuery: Function;
}

const SearchBar = ({
  onClose,
  searchQuery,
  setSearchQuery,
}: SearchBarProps) => {
  const [showSearchInput, setShowSearchInput] = useState(false);

  return (
    <div className="flex items-center justify-center space-x-2 mx-auto">
      <div>
        <ArrowLeft
          size={24}
          onClick={() => {
            if (showSearchInput) {
              setShowSearchInput(false);
            } else {
              onClose();
            }
          }}
          className="cursor-pointer text-gray-600"
        />
      </div>
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="outline-none px-4 py-1 rounded-md"
        onClick={() => {
          setShowSearchInput(true);
        }}
      />
      {showSearchInput ? (
        <div>
          <X
            size={28}
            onClick={() => setSearchQuery("")}
            className="cursor-pointer text-gray-600"
          />
        </div>
      ) : (
        <div className="flex items-center">
          <button
            onClick={() => {
              onClose();
            }}
            className="bg-primary text-white px-4 py-2 rounded-full"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
