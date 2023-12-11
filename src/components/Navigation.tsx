"use client";

import { NavigationProps } from "@/types/form";

const Navigation: React.FC<NavigationProps> = ({
  activePage,
  onPageChange,
}) => {
  const totalPages = 4;

  return (
    <div className="flex w-full px-4 mt-2 mx-auto justify-between md:max-w-md">
      {[...Array(totalPages)].map((_, index) => (
        <div
          key={index}
          className={
            index <= activePage
              ? "w-14 border-solid border-y-[1px] border-primary"
              : "w-14 border-solid border-y-[1px] border-gray-300"
          }
        />
      ))}
    </div>
  );
};

export default Navigation;
