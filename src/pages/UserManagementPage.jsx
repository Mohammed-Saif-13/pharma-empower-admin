import { useMemo } from "react";
import { useCRUD } from "@/hooks/useCRUD";
import { useFilters } from "@/hooks/useFilters";
import DataTable from "@/components/common/DataTable";
import SearchBar from "@/components/common/SearchBar";
import FilterDropdown from "@/components/common/FilterDropdown";
import ActiveFilters from "@/components/common/ActiveFilters";
import StatsCard from "@/components/common/StatsCard";
import ActionButtons from "@/components/common/ActionButtons";
import StatusBadge from "@/components/common/StatusBadge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserPlus, Mail, Calendar, X } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { statusFilterOptions } from "@/utils/filterOptions";
import { statusBadgeConfig } from "@/utils/badgeConfig";
import { mockUsersData } from "@/data/mockData"; // ✅ IMPORT FROM CENTRALIZED FILE

const UserManagementPage = () => {
    const {
        data: users,
        setData: setUsers,
        selectedItem: selectedUser,
        isViewOpen,
        setIsViewOpen,
        handleView,
        handleDelete,
    } = useCRUD(mockUsersData, "User"); // ✅ USING CENTRALIZED DATA

    const {
        searchQuery,
        setSearchQuery,
        filters,
        updateFilter,
        removeFilter,
        clearAllFilters,
        filteredData,
        hasActiveFilters,
    } = useFilters(users, ["status"]);

    const stats = useMemo(
        () => ({
            total: users.length,
            active: users.filter((u) => u.status === "active").length,
            blocked: users.filter((u) => u.status === "blocked").length,
            inactive: users.filter((u) => u.status === "inactive").length,
        }),
        [users]
    );

    const handleBlockUser = (userId) => {
        setUsers(
            users.map((user) =>
                user.id === userId
                    ? { ...user, status: user.status === "blocked" ? "active" : "blocked" }
                    : user
            )
        );
    };

    const columns = [
        {
            key: "name",
            label: "User",
            render: (user) => (
                <div>
                    <p className="font-medium text-gray-900">{user.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {user.email}
                    </p>
                </div>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (user) => <StatusBadge status={user.status} config={statusBadgeConfig} />,
        },
        {
            key: "joinedAt",
            label: "Joined",
            render: (user) => (
                <div className="text-sm">
                    <p className="text-gray-900">{formatDateTime(user.joinedAt)}</p>
                    <p className="text-gray-500 flex items-center gap-1 mt-1">
                        <Calendar className="h-3 w-3" />
                        Last: {formatDateTime(user.lastLogin)}
                    </p>
                </div>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            className: "text-right",
            render: (user) => (
                <ActionButtons
                    actions={[
                        {
                            type: "view",
                            tooltip: "View Details",
                            onClick: () => handleView(user),
                        },
                        {
                            type: "block",
                            tooltip: user.status === "blocked" ? "Unblock User" : "Block User",
                            onClick: () => handleBlockUser(user.id),
                            className: user.status === "blocked" ? "text-green-600" : "text-red-600",
                        },
                        {
                            type: "delete",
                            tooltip: "Delete User",
                            onClick: () => handleDelete(user.id),
                            className: "text-red-600 hover:text-red-700",
                        },
                    ]}
                />
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">User Management</h1>
                    <p className="text-gray-500 mt-1 text-sm lg:text-base">Manage registered users</p>
                </div>
                <Button className="w-full sm:w-auto">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Add New User
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                <StatsCard title="Total Users" value={stats.total} />
                <StatsCard title="Active" value={stats.active} color="text-green-600" />
                <StatsCard title="Blocked" value={stats.blocked} color="text-red-600" />
                <StatsCard title="Inactive" value={stats.inactive} color="text-gray-600" />
            </div>

            {/* Main Content */}
            <Card>
                <CardHeader>
                    <CardTitle>All Users</CardTitle>
                    <CardDescription>View and manage user accounts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-2">
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search by name or email..."
                        />
                        <div className="flex gap-2 flex-shrink-0">
                            <FilterDropdown
                                label="Status"
                                options={statusFilterOptions}
                                value={filters.status}
                                onChange={(value) => updateFilter("status", value)}
                            />
                            {hasActiveFilters && (
                                <Button variant="ghost" onClick={clearAllFilters} className="gap-2 whitespace-nowrap">
                                    <X className="h-4 w-4" />
                                    <span className="hidden sm:inline">Clear</span>
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Active Filters */}
                    <ActiveFilters
                        filters={{ status: filters.status, search: searchQuery }}
                        onRemove={removeFilter}
                        onClearAll={clearAllFilters}
                    />

                    {/* Results Count */}
                    <div className="text-sm text-gray-600">
                        Showing <span className="font-semibold">{filteredData.length}</span> of{" "}
                        <span className="font-semibold">{users.length}</span> users
                    </div>

                    {/* Table */}
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        isLoading={false}
                        emptyMessage="No users found matching your filters"
                    />
                </CardContent>
            </Card>

            {/* View Dialog */}
            <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>User Details</DialogTitle>
                        <DialogDescription>Complete information about the user</DialogDescription>
                    </DialogHeader>
                    {selectedUser && (
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500">Name</label>
                                <p className="text-base font-semibold">{selectedUser.name}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Email</label>
                                <p className="text-base">{selectedUser.email}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Status</label>
                                <div className="mt-1">
                                    <StatusBadge status={selectedUser.status} config={statusBadgeConfig} />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Joined Date</label>
                                <p className="text-base">{formatDateTime(selectedUser.joinedAt)}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Last Login</label>
                                <p className="text-base">{formatDateTime(selectedUser.lastLogin)}</p>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default UserManagementPage;