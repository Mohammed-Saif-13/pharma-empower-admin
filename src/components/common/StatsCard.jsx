import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const StatsCard = ({ title, value, icon: Icon, color = "text-gray-600", onClick }) => {
    return (
        <Card
            className={cn(
                "hover:shadow-lg transition-all duration-200 border-l-4",
                onClick ? "cursor-pointer" : "",
                color === "text-green-600" && "border-l-green-500",
                color === "text-blue-600" && "border-l-blue-500",
                color === "text-red-600" && "border-l-red-500",
                color === "text-yellow-600" && "border-l-yellow-500",
                color === "text-purple-600" && "border-l-purple-500",
                color === "text-orange-600" && "border-l-orange-500",
                color === "text-amber-600" && "border-l-amber-500",
                !color.includes("text-") && "border-l-gray-500"
            )}
            onClick={onClick}
        >
            <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                    <CardTitle className={`text-sm font-medium ${color}`}>
                        {title}
                    </CardTitle>
                    {Icon && (
                        <div className={cn(
                            "h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0",
                            color === "text-green-600" && "bg-green-100",
                            color === "text-blue-600" && "bg-blue-100",
                            color === "text-red-600" && "bg-red-100",
                            color === "text-yellow-600" && "bg-yellow-100",
                            color === "text-purple-600" && "bg-purple-100",
                            color === "text-orange-600" && "bg-orange-100",
                            color === "text-amber-600" && "bg-amber-100",
                            !color.includes("text-") && "bg-gray-100"
                        )}>
                            <Icon className={`h-5 w-5 ${color}`} />
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent>
                <p className={`text-xl lg:text-2xl font-bold ${color}`}>{value}</p>
            </CardContent>
        </Card>
    );
};

export default StatsCard;