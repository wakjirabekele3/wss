"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { CATEGORY_OPTIONS, PRICE_OPTIONS } from "./filter-options";

const GROUPS = [
  { key: "categories", title: "Categories", options: CATEGORY_OPTIONS },
  { key: "price", title: "Price", options: PRICE_OPTIONS },
];

/**
 * Shared by the desktop sidebar and the mobile sheet so the two can
 * never drift apart. `idPrefix` keeps checkbox ids unique when both
 * are in the DOM at the same time.
 */
const FilterPanel = ({ filter, onToggle, idPrefix = "filter" }) => {
  return (
    <Accordion defaultValue={["categories", "price"]} type="multiple">
      {GROUPS.map((group) => (
        <AccordionItem key={group.key} value={group.key}>
          <AccordionTrigger className="py-3 text-sm text-foreground transition-colors hover:text-sky-700 hover:no-underline dark:hover:text-sky-400">
            <span className="font-medium">{group.title}</span>
          </AccordionTrigger>

          <AccordionContent className="animate-none pt-3">
            <ul className="space-y-3">
              {group.options.map((option) => {
                const id = `${idPrefix}-${group.key}-${option.value}`;
                return (
                  <li
                    key={option.value}
                    className="group -mx-2 flex items-center gap-3 rounded-md px-2 transition-colors hover:bg-sky-50 dark:hover:bg-sky-950/40"
                  >
                    <Checkbox
                      id={id}
                      checked={filter[group.key].includes(option.value)}
                      onCheckedChange={() =>
                        onToggle({ type: group.key, value: option.value })
                      }
                    />
                    <label
                      htmlFor={id}
                      className="flex-1 cursor-pointer py-2 text-sm text-muted-foreground transition-colors group-hover:text-sky-700 dark:group-hover:text-sky-400"
                    >
                      {option.label}
                    </label>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default FilterPanel;