import { Badge } from "@/components/ui/badge";

const StatusBadge = ({ status, config }) => {
    const badgeConfig = config[status] || {
        label: status,
        class: "bg-gray-100 text-gray-800 cursor-default"
    };

    return (
        <Badge className={`${badgeConfig.class} pointer-events-none select-none`}>
            {badgeConfig.label}
        </Badge>
    );
};

export default StatusBadge;