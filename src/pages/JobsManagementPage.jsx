import { useState, useMemo } from "react";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, MapPin, Users, Briefcase, X } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { jobStatusFilterOptions, jobTypeFilterOptions } from "@/utils/filterOptions";
import { statusBadgeConfig, typeBadgeConfig } from "@/utils/badgeConfig";
import { mockJobsData } from "@/data/mockData"; // ✅ IMPORT FROM CENTRALIZED FILE

const JobsManagementPage = () => {
    const {
        data: jobs,
        selectedItem,
        isViewOpen,
        setIsViewOpen,
        isEditOpen,
        setIsEditOpen,
        isAddOpen,
        setIsAddOpen,
        handleView,
        handleEdit,
        handleAdd,
        handleDelete,
        handleCreate,
        handleUpdate,
    } = useCRUD(mockJobsData, "Job"); // ✅ USING CENTRALIZED DATA

    const {
        searchQuery,
        setSearchQuery,
        filters,
        updateFilter,
        removeFilter,
        clearAllFilters,
        filteredData,
        hasActiveFilters,
    } = useFilters(jobs, ["status", "type"]);

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        type: "Full-time",
        experience: "",
        salary: "",
        postedDate: "",
        deadline: "",
        description: "",
        status: "active",
    });

    const stats = useMemo(
        () => ({
            total: jobs.length,
            active: jobs.filter((j) => j.status === "active").length,
            draft: jobs.filter((j) => j.status === "draft").length,
            closed: jobs.filter((j) => j.status === "closed").length,
            totalApplicants: jobs.reduce((sum, job) => sum + job.applicants, 0),
        }),
        [jobs]
    );

    const openAddDialog = () => {
        setFormData({
            title: "",
            company: "",
            location: "",
            type: "Full-time",
            experience: "",
            salary: "",
            postedDate: "",
            deadline: "",
            description: "",
            status: "active",
        });
        handleAdd();
    };

    const openEditDialog = (job) => {
        setFormData(job);
        handleEdit(job);
    };

    const submitForm = () => {
        if (isAddOpen) {
            handleCreate({ ...formData, applicants: 0 });
        } else {
            handleUpdate({ ...selectedItem, ...formData });
        }
    };

    const columns = [
        {
            key: "title",
            label: "Job Title",
            render: (job) => (
                <div>
                    <p className="font-medium text-gray-900">{job.title}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                        <Briefcase className="h-3 w-3" />
                        {job.company}
                    </p>
                </div>
            ),
        },
        {
            key: "location",
            label: "Location",
            render: (job) => (
                <p className="text-sm text-gray-700 flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {job.location}
                </p>
            ),
        },
        {
            key: "type",
            label: "Type",
            render: (job) => <StatusBadge status={job.type} config={typeBadgeConfig} />,
        },
        {
            key: "salary",
            label: "Salary",
            render: (job) => <p className="text-sm font-semibold text-gray-900">{job.salary}</p>,
        },
        {
            key: "applicants",
            label: "Applicants",
            render: (job) => (
                <p className="text-sm text-gray-700 flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    {job.applicants}
                </p>
            ),
        },
        {
            key: "status",
            label: "Status",
            render: (job) => <StatusBadge status={job.status} config={statusBadgeConfig} />,
        },
        {
            key: "actions",
            label: "Actions",
            className: "text-right",
            render: (job) => (
                <ActionButtons
                    actions={[
                        { type: "view", tooltip: "View Details", onClick: () => handleView(job) },
                        { type: "edit", tooltip: "Edit Job", onClick: () => openEditDialog(job) },
                        {
                            type: "delete",
                            tooltip: "Delete Job",
                            onClick: () => handleDelete(job.id),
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
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Jobs Management</h1>
                    <p className="text-gray-500 mt-1 text-sm lg:text-base">Manage pharmaceutical job postings</p>
                </div>
                <Button onClick={openAddDialog} className="w-full sm:w-auto">
                    <Plus className="h-4 w-4 mr-2" />
                    Post New Job
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-4 mb-6">
                <StatsCard title="Total Jobs" value={stats.total} />
                <StatsCard title="Active" value={stats.active} color="text-green-600" />
                <StatsCard title="Draft" value={stats.draft} color="text-yellow-600" />
                <StatsCard title="Closed" value={stats.closed} color="text-red-600" />
                <StatsCard title="Applicants" value={stats.totalApplicants} color="text-blue-600" />
            </div>

            {/* Main Content */}
            <Card>
                <CardHeader>
                    <CardTitle>All Job Postings</CardTitle>
                    <CardDescription>View and manage job listings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-2">
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search by title, company, or location..."
                        />
                        <div className="flex gap-2 flex-shrink-0">
                            <FilterDropdown
                                label="Status"
                                options={jobStatusFilterOptions}
                                value={filters.status}
                                onChange={(value) => updateFilter("status", value)}
                            />
                            <FilterDropdown
                                label="Type"
                                options={jobTypeFilterOptions}
                                value={filters.type}
                                onChange={(value) => updateFilter("type", value)}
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
                        filters={{ status: filters.status, type: filters.type, search: searchQuery }}
                        onRemove={removeFilter}
                        onClearAll={clearAllFilters}
                    />

                    {/* Results Count */}
                    <div className="text-sm text-gray-600">
                        Showing <span className="font-semibold">{filteredData.length}</span> of{" "}
                        <span className="font-semibold">{jobs.length}</span> jobs
                    </div>

                    {/* Table */}
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        isLoading={false}
                        emptyMessage="No job postings found matching your filters"
                    />
                </CardContent>
            </Card>

            {/* View Dialog */}
            <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Job Details</DialogTitle>
                    </DialogHeader>
                    {selectedItem && (
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500">Job Title</label>
                                <p className="text-lg font-semibold">{selectedItem.title}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Company</label>
                                    <p className="text-base">{selectedItem.company}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Location</label>
                                    <p className="text-base">{selectedItem.location}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Type</label>
                                    <div className="mt-1">
                                        <StatusBadge status={selectedItem.type} config={typeBadgeConfig} />
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Salary</label>
                                    <p className="text-base font-semibold">{selectedItem.salary}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Status</label>
                                    <div className="mt-1">
                                        <StatusBadge status={selectedItem.status} config={statusBadgeConfig} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Description</label>
                                <p className="text-base bg-gray-50 p-4 rounded-lg mt-1">
                                    {selectedItem.description}
                                </p>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Add/Edit Dialog */}
            <Dialog
                open={isAddOpen || isEditOpen}
                onOpenChange={(open) => {
                    setIsAddOpen(open);
                    setIsEditOpen(open);
                }}
            >
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{isAddOpen ? "Post New Job" : "Edit Job Posting"}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="title">Job Title *</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="company">Company Name *</Label>
                                <Input
                                    id="company"
                                    value={formData.company}
                                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="location">Location *</Label>
                                <Input
                                    id="location"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="type">Job Type *</Label>
                                <select
                                    id="type"
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                                >
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Internship">Internship</option>
                                </select>
                            </div>
                            <div>
                                <Label htmlFor="experience">Experience *</Label>
                                <Input
                                    id="experience"
                                    value={formData.experience}
                                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="salary">Salary Range *</Label>
                            <Input
                                id="salary"
                                value={formData.salary}
                                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="postedDate">Posted Date *</Label>
                                <Input
                                    id="postedDate"
                                    type="date"
                                    value={formData.postedDate}
                                    onChange={(e) => setFormData({ ...formData, postedDate: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="deadline">Deadline *</Label>
                                <Input
                                    id="deadline"
                                    type="date"
                                    value={formData.deadline}
                                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="status">Status *</Label>
                            <select
                                id="status"
                                value={formData.status}
                                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                className="w-full h-10 px-3 rounded-md border border-input bg-background"
                            >
                                <option value="active">Active</option>
                                <option value="draft">Draft</option>
                                <option value="closed">Closed</option>
                            </select>
                        </div>
                        <div>
                            <Label htmlFor="description">Job Description *</Label>
                            <textarea
                                id="description"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows={4}
                                className="w-full px-3 py-2 rounded-md border border-input bg-background"
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => { setIsAddOpen(false); setIsEditOpen(false); }}>
                            Cancel
                        </Button>
                        <Button onClick={submitForm}>{isAddOpen ? "Post Job" : "Update Job"}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default JobsManagementPage;