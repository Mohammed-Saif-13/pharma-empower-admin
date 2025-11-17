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
import { Plus, Clock, X } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { courseStatusFilterOptions, courseLevelFilterOptions } from "@/utils/filterOptions";
import { statusBadgeConfig, levelBadgeConfig } from "@/utils/badgeConfig";
import { mockCoursesData } from "@/data/mockData"; // ✅ IMPORT FROM CENTRALIZED FILE

const CoursesManagementPage = () => {
    const {
        data: courses,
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
    } = useCRUD(mockCoursesData, "Course"); // ✅ USING CENTRALIZED DATA

    const {
        searchQuery,
        setSearchQuery,
        filters,
        updateFilter,
        removeFilter,
        clearAllFilters,
        filteredData,
        hasActiveFilters,
    } = useFilters(courses, ["status", "level"]);

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        duration: "",
        level: "Beginner",
        price: "",
        instructor: "",
        startDate: "",
        description: "",
        status: "active",
    });

    const stats = useMemo(
        () => ({
            total: courses.length,
            active: courses.filter((c) => c.status === "active").length,
            draft: courses.filter((c) => c.status === "draft").length,
            inactive: courses.filter((c) => c.status === "inactive").length,
        }),
        [courses]
    );

    const openAddDialog = () => {
        setFormData({
            title: "",
            category: "",
            duration: "",
            level: "Beginner",
            price: "",
            instructor: "",
            startDate: "",
            description: "",
            status: "active",
        });
        handleAdd();
    };

    const openEditDialog = (course) => {
        setFormData(course);
        handleEdit(course);
    };

    const submitForm = () => {
        if (isAddOpen) {
            handleCreate({ ...formData, enrollments: 0 });
        } else {
            handleUpdate({ ...selectedItem, ...formData });
        }
    };

    const columns = [
        {
            key: "title",
            label: "Course",
            render: (course) => (
                <div>
                    <p className="font-medium text-gray-900">{course.title}</p>
                    <p className="text-sm text-gray-500">{course.category}</p>
                </div>
            ),
        },
        {
            key: "instructor",
            label: "Instructor",
            render: (course) => <p className="text-sm text-gray-700">{course.instructor}</p>,
        },
        {
            key: "level",
            label: "Level",
            render: (course) => <StatusBadge status={course.level} config={levelBadgeConfig} />,
        },
        {
            key: "duration",
            label: "Duration",
            render: (course) => (
                <p className="text-sm text-gray-600 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {course.duration}
                </p>
            ),
        },
        {
            key: "price",
            label: "Price",
            render: (course) => <p className="text-sm font-semibold text-gray-900">{course.price}</p>,
        },
        {
            key: "enrollments",
            label: "Enrollments",
            render: (course) => <p className="text-sm text-gray-700">{course.enrollments} students</p>,
        },
        {
            key: "status",
            label: "Status",
            render: (course) => <StatusBadge status={course.status} config={statusBadgeConfig} />,
        },
        {
            key: "actions",
            label: "Actions",
            className: "text-right",
            render: (course) => (
                <ActionButtons
                    actions={[
                        { type: "view", tooltip: "View Details", onClick: () => handleView(course) },
                        { type: "edit", tooltip: "Edit Course", onClick: () => openEditDialog(course) },
                        {
                            type: "delete",
                            tooltip: "Delete Course",
                            onClick: () => handleDelete(course.id),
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
                    <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Courses Management</h1>
                    <p className="text-gray-500 mt-1 text-sm lg:text-base">Manage all pharmaceutical courses</p>
                </div>
                <Button onClick={openAddDialog} className="w-full sm:w-auto">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Course
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                <StatsCard title="Total Courses" value={stats.total} />
                <StatsCard title="Active" value={stats.active} color="text-green-600" />
                <StatsCard title="Draft" value={stats.draft} color="text-yellow-600" />
                <StatsCard title="Inactive" value={stats.inactive} color="text-gray-600" />
            </div>

            {/* Main Content */}
            <Card>
                <CardHeader>
                    <CardTitle>All Courses</CardTitle>
                    <CardDescription>View and manage course listings</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* Search & Filters */}
                    <div className="flex flex-col sm:flex-row gap-2">
                        <SearchBar
                            value={searchQuery}
                            onChange={setSearchQuery}
                            placeholder="Search by title, category, or instructor..."
                        />
                        <div className="flex gap-2 flex-shrink-0">
                            <FilterDropdown
                                label="Status"
                                options={courseStatusFilterOptions}
                                value={filters.status}
                                onChange={(value) => updateFilter("status", value)}
                            />
                            <FilterDropdown
                                label="Level"
                                options={courseLevelFilterOptions}
                                value={filters.level}
                                onChange={(value) => updateFilter("level", value)}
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
                        filters={{ status: filters.status, level: filters.level, search: searchQuery }}
                        onRemove={removeFilter}
                        onClearAll={clearAllFilters}
                    />

                    {/* Results Count */}
                    <div className="text-sm text-gray-600">
                        Showing <span className="font-semibold">{filteredData.length}</span> of{" "}
                        <span className="font-semibold">{courses.length}</span> courses
                    </div>

                    {/* Table */}
                    <DataTable
                        columns={columns}
                        data={filteredData}
                        isLoading={false}
                        emptyMessage="No courses found matching your filters"
                    />
                </CardContent>
            </Card>

            {/* View Dialog */}
            <Dialog open={isViewOpen} onOpenChange={setIsViewOpen}>
                <DialogContent className="max-w-2xl">
                    <DialogHeader>
                        <DialogTitle>Course Details</DialogTitle>
                    </DialogHeader>
                    {selectedItem && (
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-gray-500">Title</label>
                                <p className="text-lg font-semibold">{selectedItem.title}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Category</label>
                                    <p className="text-base">{selectedItem.category}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Level</label>
                                    <div className="mt-1">
                                        <StatusBadge status={selectedItem.level} config={levelBadgeConfig} />
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Duration</label>
                                    <p className="text-base">{selectedItem.duration}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Price</label>
                                    <p className="text-base font-semibold">{selectedItem.price}</p>
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-500">Status</label>
                                    <div className="mt-1">
                                        <StatusBadge status={selectedItem.status} config={statusBadgeConfig} />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-500">Instructor</label>
                                <p className="text-base">{selectedItem.instructor}</p>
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
                        <DialogTitle>{isAddOpen ? "Add New Course" : "Edit Course"}</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="title">Course Title *</Label>
                            <Input
                                id="title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="category">Category *</Label>
                                <Input
                                    id="category"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="level">Level *</Label>
                                <select
                                    id="level"
                                    value={formData.level}
                                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                                    className="w-full h-10 px-3 rounded-md border border-input bg-background"
                                >
                                    <option value="Beginner">Beginner</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Advanced">Advanced</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="duration">Duration *</Label>
                                <Input
                                    id="duration"
                                    value={formData.duration}
                                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label htmlFor="price">Price *</Label>
                                <Input
                                    id="price"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="instructor">Instructor Name *</Label>
                            <Input
                                id="instructor"
                                value={formData.instructor}
                                onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="startDate">Start Date *</Label>
                                <Input
                                    id="startDate"
                                    type="date"
                                    value={formData.startDate}
                                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                />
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
                                    <option value="inactive">Inactive</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="description">Description *</Label>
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
                        <Button onClick={submitForm}>{isAddOpen ? "Add Course" : "Update Course"}</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default CoursesManagementPage;