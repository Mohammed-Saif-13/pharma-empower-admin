import { useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StatsCard from "@/components/common/StatsCard";
import { Newspaper, Users, MessageSquare, TrendingUp, BookOpen, Briefcase, Eye, Clock } from "lucide-react";
import { mockNewsData, mockUsersData, mockContactsData, mockCoursesData, mockJobsData } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

const DashboardPage = () => {
    const navigate = useNavigate();
    // Calculate stats from all data sources
    const stats = useMemo(() => ({
        news: {
            total: mockNewsData.length,
            visible: mockNewsData.filter((n) => n.isVisible).length,
        },
        users: {
            total: mockUsersData.length,
            active: mockUsersData.filter((u) => u.status === "active").length,
        },
        contacts: {
            total: mockContactsData.length,
            unread: mockContactsData.filter((c) => c.status === "unread").length,
        },
        courses: {
            total: mockCoursesData.length,
            active: mockCoursesData.filter((c) => c.status === "active").length,
            enrollments: mockCoursesData.reduce((sum, c) => sum + c.enrollments, 0),
        },
        jobs: {
            total: mockJobsData.length,
            active: mockJobsData.filter((j) => j.status === "active").length,
            applicants: mockJobsData.reduce((sum, j) => sum + j.applicants, 0),
        },
    }), []);

    const recentActivities = [
        { id: 1, type: "user", message: "New user registered: Nikhil Joshi", time: "2 hours ago" },
        { id: 2, type: "contact", message: "New contact form submission received", time: "3 hours ago" },
        { id: 3, type: "course", message: "12 new enrollments in Clinical Pharmacology", time: "5 hours ago" },
        { id: 4, type: "job", message: "45 applications for QC Analyst position", time: "7 hours ago" },
        { id: 5, type: "news", message: "3 new pharma articles published", time: "1 day ago" },
    ];

    return (
        <div className="space-y-6">
            {/* Welcome Section */}
            <div className="mb-6">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
                <p className="text-gray-500 mt-1 text-sm lg:text-base">Overview of your platform's performance</p>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mb-6">
                <StatsCard
                    title="Total News Articles"
                    value={stats.news.total}
                    icon={Newspaper}
                    color="text-blue-600"
                />
                <StatsCard
                    title="Registered Users"
                    value={stats.users.total}
                    icon={Users}
                    color="text-green-600"
                />
                <StatsCard
                    title="Contact Submissions"
                    value={stats.contacts.total}
                    icon={MessageSquare}
                    color="text-purple-600"
                />
                <StatsCard
                    title="Total Engagement"
                    value="94.2%"
                    icon={TrendingUp}
                    color="text-orange-600"
                />
            </div>

            {/* Secondary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 lg:gap-4 mb-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">
                            Visible News Articles
                        </CardTitle>
                        <Eye className="h-5 w-5 text-blue-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-600">{stats.news.visible}</div>
                        <p className="text-xs text-gray-500 mt-1">
                            out of {stats.news.total} total articles
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">
                            Active Users
                        </CardTitle>
                        <Users className="h-5 w-5 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{stats.users.active}</div>
                        <p className="text-xs text-gray-500 mt-1">
                            {((stats.users.active / stats.users.total) * 100).toFixed(1)}% of all users
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-gray-600">
                            Unread Messages
                        </CardTitle>
                        <MessageSquare className="h-5 w-5 text-purple-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-purple-600">{stats.contacts.unread}</div>
                        <p className="text-xs text-gray-500 mt-1">Requires your attention</p>
                    </CardContent>
                </Card>
            </div>

            {/* Courses & Jobs Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <BookOpen className="h-5 w-5 text-primary" />
                            <CardTitle>Courses Overview</CardTitle>
                        </div>
                        <CardDescription>Course statistics and enrollments</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Total Courses</span>
                            <span className="text-lg font-bold">{stats.courses.total}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Active Courses</span>
                            <span className="text-lg font-bold text-green-600">{stats.courses.active}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Total Enrollments</span>
                            <span className="text-lg font-bold text-blue-600">{stats.courses.enrollments}</span>
                        </div>
                        <div className="pt-2 border-t">
                            <p className="text-xs text-gray-500">
                                Average: {Math.round(stats.courses.enrollments / stats.courses.total)} students per course
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Briefcase className="h-5 w-5 text-primary" />
                            <CardTitle>Jobs Overview</CardTitle>
                        </div>
                        <CardDescription>Job postings and applications</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Total Job Postings</span>
                            <span className="text-lg font-bold">{stats.jobs.total}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Active Jobs</span>
                            <span className="text-lg font-bold text-green-600">{stats.jobs.active}</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Total Applicants</span>
                            <span className="text-lg font-bold text-blue-600">{stats.jobs.applicants}</span>
                        </div>
                        <div className="pt-2 border-t">
                            <p className="text-xs text-gray-500">
                                Average: {Math.round(stats.jobs.applicants / stats.jobs.total)} applicants per job
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Activity */}
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        <CardTitle>Recent Activity</CardTitle>
                    </div>
                    <CardDescription>Latest events and updates</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {recentActivities.map((activity) => (
                            <div
                                key={activity.id}
                                className="flex items-start gap-4 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                <div className="h-2 w-2 bg-primary rounded-full mt-2"></div>
                                <div className="flex-1">
                                    <p className="text-sm text-gray-900">{activity.message}</p>
                                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Manage News */}
                    <div
                        className="p-4 border rounded-lg hover:border-primary hover:shadow-md cursor-pointer transition-all"
                        onClick={() => navigate('/news')}
                    >
                        <Newspaper className="h-6 w-6 text-primary mb-2" />
                        <h3 className="font-semibold">Manage News</h3>
                        <p className="text-sm text-gray-500">Control article visibility</p>
                    </div>

                    {/* View Users */}
                    <div
                        className="p-4 border rounded-lg hover:border-primary hover:shadow-md cursor-pointer transition-all"
                        onClick={() => navigate('/users')}
                    >
                        <Users className="h-6 w-6 text-primary mb-2" />
                        <h3 className="font-semibold">View Users</h3>
                        <p className="text-sm text-gray-500">Manage user accounts</p>
                    </div>

                    {/* Review Messages */}
                    <div
                        className="p-4 border rounded-lg hover:border-primary hover:shadow-md cursor-pointer transition-all"
                        onClick={() => navigate('/contacts')}
                    >
                        <MessageSquare className="h-6 w-6 text-primary mb-2" />
                        <h3 className="font-semibold">Review Messages</h3>
                        <p className="text-sm text-gray-500">Check contact submissions</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default DashboardPage;