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
import { Mail, Phone, Calendar, X } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import { messageStatusFilterOptions } from "@/utils/filterOptions";
import { statusBadgeConfig } from "@/utils/badgeConfig";
import { mockContactsData } from "@/data/mockData"; // ✅ IMPORT FROM CENTRALIZED FILE

const ContactSubmissionsPage = () => {
    const {
        data: contacts,
        setData: setContacts,
        selectedItem: selectedContact,
        isViewOpen,
        setIsViewOpen,
        handleView,
        handleDelete,
    } = useCRUD(mockContactsData, "Contact"); // ✅ USING CENTRALIZED DATA

    const {
        searchQuery,
        setSearchQuery,
        filters,
        updateFilter,
        removeFilter,
        clearAllFilters,
        filteredData,
        hasActiveFilters,
    } = useFilters(contacts, ["status"]);

    const stats = useMemo(
        () => ({
            total: contacts.length,
            unread: contacts.filter((c) => c.status === "unread").length,
            read: contacts.filter((c) => c.status === "read").length,
            archived: contacts.filter((c) => c.status === "archived").length,
        }),
        [contacts]
    );

    const handleViewMessage = (contact) => {
        handleView(contact);
        // Mark as read
        if (contact.status === "unread") {
            setContacts(
                contacts.map((c) => (c.id === contact.id ? { ...c, status: "read" } : c))
            );
        }
    };

    const handleArchive = (contactId) => {
        setContacts(
            contacts.map((c) => (c.id === contactId ? { ...c, status: "archived" } : c))
        );
    };

    const columns = [
        {
            key: "name",
            label: "Contact",
            render: (contact) => (
                <div>
                    <p className="font-medium text-gray-900">{contact.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Mail className="h-3 w-3" />
                        {contact.email}
                    </p>
                </div>
            ),
        },
        {
            key: "subject",
            label: "Subject",
            className: "max-w-xs",
            render: (contact) => <p className="truncate text-gray-700">{contact.subject}</p>,
        },
        {
            key: "status",
            label: "Status",
            render: (contact) => <StatusBadge status={contact.status} config={statusBadgeConfig} />,
        },
        {
            key: "submittedAt",
            label: "Submitted",
            render: (contact) => (
                <div className="text-sm text-gray-600">
                    <p className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDateTime(contact.submittedAt)}
                    </p>
                </div>
            ),
        },
        {
            key: "actions",
            label: "Actions",
            className: "text-right",
            render: (contact) => (
                <ActionButtons
                    actions={[
                        {
                            type: "view",
                            tooltip: "View Message",
                            onClick: () => handleViewMessage(contact),
                        },
                        {
                            type: "archive",
                            tooltip: "Archive Message",
                            onClick: () => handleArchive(contact.id),
                        },
                        {
                            type: "delete",
                            tooltip: "Delete Message",
                            onClick: () => handleDelete(contact.id),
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
            <div className="mb-6">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Contact Submissions</h1>
                <p className="text-gray-500 mt-1 text-sm lg:text-base">View and manage contact form submissions</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                <StatsCard title="Total Messages" value={stats.total} />
                <StatsCard title="Unread" value={stats.unread} color="text-blue-600" />
                <StatsCard title="Read" value={stats.read} color="text-gray-600" />
                <StatsCard title="Archived" value={stats.archived} color="text-amber-600" />
            </div>

            {/* Main Content */}
            <Card>
                <CardHeader>
                    <CardTitle>All Submissions</CardTitle>
                    <CardDescription>View and manage contact messages</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-2">
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search by name, email, or subject..."
                        />
                        <div className="flex gap-2 flex-shrink-0">
                            <FilterDropdown
                                label="Status"
                                options={messageStatusFilterOptions}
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
                        <span className="font-semibold">{contacts.length}</span> messages
                    </div>

                    {/* Table */}
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        isLoading={false}
                        emptyMessage="No contact submissions found matching your filters"
                    />
                </CardContent>
            </Card>

            {/* View Dialog */}
            <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Message Details</DialogTitle>
                        <DialogDescription>Full contact submission details</DialogDescription>
                    </DialogHeader>
                    {selectedContact && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Name</label>
                                    <p className="text-base font-semibold">{selectedContact.name}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Status</label>
                                    <div className="mt-1">
                                        <StatusBadge status={selectedContact.status} config={statusBadgeConfig} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Email</label>
                                <p className="text-base flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    {selectedContact.email}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Phone</label>
                                <p className="text-base flex items-center gap-2">
                                    <Phone className="h-4 w-4" />
                                    {selectedContact.phone}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Subject</label>
                                <p className="text-base">{selectedContact.subject}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Message</label>
                                <p className="text-base bg-gray-50 p-4 rounded-lg mt-1">
                                    {selectedContact.message}
                                </p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Submitted At</label>
                                <p className="text-base">{formatDateTime(selectedContact.submittedAt)}</p>
                            </div>
                            <div className="flex gap-2 pt-4">
                                <Button className="flex-1">
                                    <Mail className="h-4 w-4 mr-2" />
                                    Reply via Email
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => {
                                        handleArchive(selectedContact.id);
                                        setIsViewOpen(false);
                                    }}
                                >
                                    Archive
                                </Button>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default ContactSubmissionsPage;