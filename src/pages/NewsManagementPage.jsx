import { useMemo } from "react";
import { useAdminNews } from "@/hooks/useAdminNews";
import { useFilters } from "@/hooks/useFilters";
import DataTable from "@/components/common/DataTable";
import SearchBar from "@/components/common/SearchBar";
import ActiveFilters from "@/components/common/ActiveFilters";
import StatsCard from "@/components/common/StatsCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { RefreshCw, ExternalLink, Newspaper } from "lucide-react";
import { formatDateTime } from "@/lib/utils";

const NewsManagementPage = () => {
    const { news, isLoading, refetch, toggleVisibility } = useAdminNews();

    const {
        searchQuery,
        setSearchQuery,
        clearAllFilters,
        filteredData,
        hasActiveFilters,
    } = useFilters(news, []);

    const stats = useMemo(
        () => ({
            total: news.length,
            visible: news.filter((a) => a.isVisible).length,
            hidden: news.filter((a) => !a.isVisible).length,
        }),
        [news]
    );

    const handleToggle = async (article) => {
        await toggleVisibility(article.id, article.isVisible);
    };

    const columns = [
        {
            key: "title",
            label: "Title",
            className: "max-w-md",
            render: (article) => (
                <div>
                    <p className="font-medium text-gray-900 line-clamp-2">{article.title}</p>
                    {article.url && (
                        <a
                            href={article.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs text-blue-600 hover:underline flex items-center gap-1 mt-1"
                        >
                            View original <ExternalLink className="h-3 w-3" />
                        </a>
                    )}
                </div>
            ),
        },
        {
            key: "source",
            label: "Source",
            render: (article) => <Badge variant="outline">{article.source || "Unknown"}</Badge>,
        },
        {
            key: "publishedAt",
            label: "Published",
            render: (article) => (
                <span className="text-sm text-gray-600">
                    {article.publishedAt ? formatDateTime(article.publishedAt) : "N/A"}
                </span>
            ),
        },
        {
            key: "isVisible",
            label: "Visibility",
            className: "text-center",
            render: (article) => (
                <div className="flex items-center justify-center space-x-2">
                    <Switch
                        checked={article.isVisible}
                        onCheckedChange={() => handleToggle(article)}
                    />
                    <span
                        className={`text-sm font-medium ${article.isVisible ? "text-green-600" : "text-gray-400"
                            }`}
                    >
                        {article.isVisible ? "Visible" : "Hidden"}
                    </span>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">News Management</h1>
                    <p className="text-gray-500 mt-1 text-sm lg:text-base">Control article visibility on main website</p>
                </div>
                <Button onClick={refetch} disabled={isLoading} className="w-full sm:w-auto">
                    <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
                    Refresh
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 lg:gap-4 mb-6">
                <StatsCard title="Total Articles" value={stats.total} icon={Newspaper} />
                <StatsCard title="Visible" value={stats.visible} color="text-green-600" />
                <StatsCard title="Hidden" value={stats.hidden} color="text-gray-600" />
            </div>

            {/* Main Content */}
            <Card>
                <CardHeader>
                    <CardTitle>Pharma News Articles</CardTitle>
                    <CardDescription>Toggle visibility to control what users see</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search */}
                    <div className="flex flex-col sm:flex-row gap-2">
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search by title or source..."
                        />
                        {hasActiveFilters && (
                            <Button variant="ghost" onClick={clearAllFilters} className="gap-2 whitespace-nowrap flex-shrink-0">
                                <X className="h-4 w-4" />
                                <span className="hidden sm:inline">Clear</span>
                            </Button>
                        )}
                    </div>

                    {/* Active Filters */}
                    {hasActiveFilters && (
                        <ActiveFilters
                            filters={{ search: searchQuery }}
                            onRemove={() => setSearchQuery("")}
                            onClearAll={clearAllFilters}
                        />
                    )}

                    {/* Results Count */}
                    <div className="text-sm text-gray-600">
                        Showing <span className="font-semibold">{filteredData.length}</span> of{" "}
                        <span className="font-semibold">{news.length}</span> articles
                    </div>

                    {/* Table */}
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        isLoading={isLoading}
                        emptyMessage="No news articles found"
                    />
                </CardContent>
            </Card>
        </div>
    );
};

export default NewsManagementPage;