import { Filter, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
    DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";

const FilterDropdown = ({ label, options, value, onChange }) => {
    const hasActiveFilter = value !== "all";

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                    <Filter className="h-4 w-4" />
                    {label}
                    {hasActiveFilter && (
                        <Badge variant="secondary" className="ml-1 rounded-full px-1 min-w-5 h-5">
                            1
                        </Badge>
                    )}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuLabel>Filter by {label}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {options.map((option) => (
                    <DropdownMenuItem key={option.value} onClick={() => onChange(option.value)}>
                        <div className="flex items-center justify-between w-full">
                            {option.label}
                            {value === option.value && (
                                <CheckCircle className="h-4 w-4 text-primary" />
                            )}
                        </div>
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default FilterDropdown;