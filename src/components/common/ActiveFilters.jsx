import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const ActiveFilters = ({ filters, onRemove, onClearAll }) => {
    const activeFilters = Object.entries(filters).filter(
        ([key, value]) => value && value !== "all"
    );

    if (activeFilters.length === 0) return null;

    return (
        <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-sm text-gray-600">Active filters:</span>
            {activeFilters.map(([key, value]) => (
                <Badge key={key} variant="secondary" className="gap-1">
                    {key}: {value}
                    <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => onRemove(key)}
                    />
                </Badge>
            ))}
            <Button variant="ghost" size="sm" onClick={onClearAll} className="h-6 px-2">
                <X className="h-3 w-3 mr-1" />
                Clear All
            </Button>
        </div>
    );
};

export default ActiveFilters;