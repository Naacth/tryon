import { useState } from "react";
import { Filter, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  productCategories,
  productColors,
  productStyles,
  type CatalogFilter,
} from "@shared/schema";

interface CatalogFiltersProps {
  filters: CatalogFilter;
  onFilterChange: (filters: CatalogFilter) => void;
  productCount: number;
}

const colorMap: Record<string, string> = {
  black: "#000000",
  white: "#FFFFFF",
  red: "#EF4444",
  blue: "#3B82F6",
  green: "#22C55E",
  yellow: "#EAB308",
  pink: "#EC4899",
  purple: "#A855F7",
  orange: "#F97316",
  brown: "#92400E",
  gray: "#6B7280",
  navy: "#1E3A8A",
  beige: "#D4C4A8",
};

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger className="flex w-full items-center justify-between py-3 font-semibold">
        {title}
        <ChevronDown
          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="pb-4">{children}</CollapsibleContent>
    </Collapsible>
  );
}

function FiltersContent({
  filters,
  onFilterChange,
  productCount,
}: CatalogFiltersProps) {
  const hasActiveFilters =
    filters.category || filters.color || filters.style || filters.minPrice || filters.maxPrice;

  const clearFilters = () => {
    onFilterChange({});
  };

  return (
    <div className="space-y-1">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {productCount} products found
        </p>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="h-auto gap-1 p-0 text-sm"
            data-testid="button-clear-filters"
          >
            <X className="h-3 w-3" />
            Clear all
          </Button>
        )}
      </div>

      <FilterSection title="Category">
        <div className="space-y-2">
          {productCategories.map((category) => (
            <div key={category} className="flex items-center gap-2">
              <Checkbox
                id={`category-${category}`}
                checked={filters.category === category}
                onCheckedChange={(checked) =>
                  onFilterChange({
                    ...filters,
                    category: checked ? category : undefined,
                  })
                }
                data-testid={`checkbox-category-${category}`}
              />
              <Label
                htmlFor={`category-${category}`}
                className="cursor-pointer capitalize"
              >
                {category}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2">
          {productColors.map((color) => (
            <button
              key={color}
              onClick={() =>
                onFilterChange({
                  ...filters,
                  color: filters.color === color ? undefined : color,
                })
              }
              className={`h-8 w-8 rounded-full border-2 transition-transform hover:scale-110 ${
                filters.color === color
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border"
              }`}
              style={{ backgroundColor: colorMap[color] }}
              title={color}
              data-testid={`button-color-${color}`}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Style">
        <div className="space-y-2">
          {productStyles.map((style) => (
            <div key={style} className="flex items-center gap-2">
              <Checkbox
                id={`style-${style}`}
                checked={filters.style === style}
                onCheckedChange={(checked) =>
                  onFilterChange({
                    ...filters,
                    style: checked ? style : undefined,
                  })
                }
                data-testid={`checkbox-style-${style}`}
              />
              <Label
                htmlFor={`style-${style}`}
                className="cursor-pointer capitalize"
              >
                {style}
              </Label>
            </div>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="space-y-4">
          <Slider
            defaultValue={[0, 500]}
            max={500}
            step={10}
            value={[filters.minPrice || 0, filters.maxPrice || 500]}
            onValueChange={([min, max]) =>
              onFilterChange({
                ...filters,
                minPrice: min > 0 ? min : undefined,
                maxPrice: max < 500 ? max : undefined,
              })
            }
            data-testid="slider-price-range"
          />
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>${filters.minPrice || 0}</span>
            <span>${filters.maxPrice || 500}+</span>
          </div>
        </div>
      </FilterSection>
    </div>
  );
}

export function CatalogFilters(props: CatalogFiltersProps) {
  return (
    <>
      <Card className="hidden border-card-border p-4 lg:block">
        <div className="mb-4 flex items-center gap-2">
          <Filter className="h-5 w-5" />
          <h3 className="font-semibold">Filters</h3>
        </div>
        <FiltersContent {...props} />
      </Card>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="outline" className="gap-2 lg:hidden" data-testid="button-open-filters">
            <Filter className="h-4 w-4" />
            Filters
          </Button>
        </SheetTrigger>
        <SheetContent side="left">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filters
            </SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <FiltersContent {...props} />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
