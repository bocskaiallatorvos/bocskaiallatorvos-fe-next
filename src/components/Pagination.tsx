import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  /** Az oldal útvonala, pl. `/blog` – az oldalszám `?page=` paraméterként kerül mögé */
  basePath: string;
}

const NAV_BUTTON =
  "p-2 rounded-lg border border-gray-300 transition-colors duration-200";
const NAV_ENABLED = `${NAV_BUTTON} hover:bg-brandButton hover:border-brandButtonHover`;
const NAV_DISABLED = `${NAV_BUTTON} opacity-50 cursor-not-allowed`;

function getPageNumbers(currentPage: number, totalPages: number) {
  const pages: (number | string)[] = [];
  const maxVisible = 5;

  if (totalPages <= maxVisible) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else if (currentPage <= 3) {
    for (let i = 1; i <= 4; i++) pages.push(i);
    pages.push("...", totalPages);
  } else if (currentPage >= totalPages - 2) {
    pages.push(1, "...");
    for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1, "...");
    for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
    pages.push("...", totalPages);
  }

  return pages;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
}: PaginationProps) {
  const hrefFor = (page: number) =>
    page <= 1 ? basePath : `${basePath}?page=${page}`;

  return (
    <nav
      className="flex items-center justify-center gap-2 mt-12"
      aria-label="Oldalak"
    >
      {currentPage > 1 ? (
        <Link
          href={hrefFor(currentPage - 1)}
          className={NAV_ENABLED}
          aria-label="Előző oldal"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
      ) : (
        <span className={NAV_DISABLED} aria-disabled="true">
          <ChevronLeft className="w-5 h-5" />
        </span>
      )}

      {getPageNumbers(currentPage, totalPages).map((page, index) =>
        typeof page === "number" ? (
          <Link
            key={index}
            href={hrefFor(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`min-w-[40px] h-10 inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 ${
              currentPage === page
                ? "bg-brandButton text-white shadow-lg scale-110"
                : "border border-gray-300 hover:bg-brandButton hover:border-brandButtonHover text-gray-700"
            }`}
          >
            {page}
          </Link>
        ) : (
          <span key={index} className="px-2 text-gray-400">
            {page}
          </span>
        ),
      )}

      {currentPage < totalPages ? (
        <Link
          href={hrefFor(currentPage + 1)}
          className={NAV_ENABLED}
          aria-label="Következő oldal"
        >
          <ChevronRight className="w-5 h-5" />
        </Link>
      ) : (
        <span className={NAV_DISABLED} aria-disabled="true">
          <ChevronRight className="w-5 h-5" />
        </span>
      )}
    </nav>
  );
}
