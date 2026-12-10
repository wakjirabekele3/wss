"use client";

import { Filter } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import FilterPanel from "./FilterPanel";

/**
 * Controlled: all filter state lives in the page, so the sheet and the
 * desktop sidebar always show the same selection.
 */
const FilterCourseMobile = ({
  filter,
  onToggle,
  onClear,
  activeCount = 0,
  resultCount = 0,
}) => {
  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button
              variant="outline"
              className="h-10 gap-2 rounded-lg"
              aria-label={
                activeCount > 0
                  ? `Filters, ${activeCount} applied`
                  : "Filters"
              }
            />
          }
        >
          <Filter className="h-4 w-4" />
          Filters
          {activeCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-700 px-1 text-xs font-medium text-white">
              {activeCount}
            </span>
          )}
        </SheetTrigger>

        <SheetContent side="left" className="flex w-full flex-col sm:max-w-sm">
          <SheetHeader>
            <SheetTitle className="text-left">Filter courses</SheetTitle>
            <SheetDescription className="text-left">
              Results update as you select.
            </SheetDescription>
          </SheetHeader>

          {/* Scrollable body */}
          <div className="flex-1 overflow-y-auto px-4">
            <FilterPanel
              filter={filter}
              onToggle={onToggle}
              idPrefix="mobile"
            />
          </div>

          <SheetFooter className="flex-row gap-2 border-t p-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClear}
              disabled={activeCount === 0}
            >
              Clear all
            </Button>
            <SheetClose render={<Button className="flex-1" />}>
              Show {resultCount} {resultCount === 1 ? "course" : "courses"}
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default FilterCourseMobile;