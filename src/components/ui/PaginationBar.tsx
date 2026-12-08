"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";

export interface PaginationResult<T> {
  pagedItems: T[];
  safePage: number;
  totalPages: number;
  showingFrom: number;
  showingTo: number;
}

export function paginateItems<T>(
  items: T[],
  currentPage: number,
  pageSize: number = 6
): PaginationResult<T> {
  const safeSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(items.length / safeSize));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const startIndex = (safePage - 1) * safeSize;
  const pagedItems = items.slice(startIndex, startIndex + safeSize);

  return {
    pagedItems,
    safePage,
    totalPages,
    showingFrom: items.length === 0 ? 0 : startIndex + 1,
    showingTo: Math.min(startIndex + safeSize, items.length),
  };
}

export interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  showingFrom: number;
  showingTo: number;
  itemLabel?: string;
  onPageChange: (nextPage: number) => void;
}

export function PaginationBar({
  currentPage,
  totalPages,
  totalItems,
  showingFrom,
  showingTo,
  itemLabel = "item",
  onPageChange,
}: PaginationBarProps) {
  if (totalItems === 0) return null;

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium text-ink-secondary tabular-nums">
          Menampilkan <strong>{showingFrom}</strong>–<strong>{showingTo}</strong>{" "}
          dari <strong>{totalItems}</strong> {itemLabel} (Halaman{" "}
          <strong>{currentPage}</strong> dari <strong>{totalPages}</strong>)
        </p>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
