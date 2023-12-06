"use client";

import { NavigationProps } from "@/types/form";

const Navigation: React.FC<NavigationProps> = ({
  activePage,
  onPageChange,
}) => {
  const totalPages = 4;

  return (
    <div className="flex space-x-4 justify-around">
      {[...Array(totalPages)].map((_, index) => (
        <button
          key={index}
          onClick={() => {
            // onPageChange(index);
          }}
        >
          <p
            className={index <= activePage ? "text-blue-800" : "text-gray-400"}
          >
            {index + 1 === activePage ? "——" : "——"}
          </p>
        </button>
      ))}
    </div>
  );
};

export default Navigation;
