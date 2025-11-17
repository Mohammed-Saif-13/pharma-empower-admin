import { Eye, Edit, Trash2, Archive, Ban } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";

const ActionButtons = ({ actions }) => {
    const iconMap = {
        view: Eye,
        edit: Edit,
        delete: Trash2,
        archive: Archive,
        block: Ban,
    };

    return (
        <TooltipProvider>
            <div className="flex justify-end gap-2">
                {actions.map((action) => {
                    const Icon = iconMap[action.type];
                    return (
                        <Tooltip key={action.type}>
                            <TooltipTrigger asChild>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={action.onClick}
                                    className={action.className}
                                >
                                    <Icon className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{action.tooltip}</p>
                            </TooltipContent>
                        </Tooltip>
                    );
                })}
            </div>
        </TooltipProvider>
    );
};

export default ActionButtons;