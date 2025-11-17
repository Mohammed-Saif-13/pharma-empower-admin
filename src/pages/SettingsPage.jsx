import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { User, Lock, Bell, Shield, Save, Eye, EyeOff } from "lucide-react";

const SettingsPage = () => {
    const { user } = useAdminAuth();
    const { toast } = useToast();

    const [profileData, setProfileData] = useState({
        name: user?.name || "Mohammed Saif",
        email: user?.email || "admin@pharmaempower.com",
        phone: "+91 98765 43210",
        bio: "Administrator at Pharma Empower Solutions",
    });

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [showPasswords, setShowPasswords] = useState({
        current: false,
        new: false,
        confirm: false,
    });

    const [notifications, setNotifications] = useState({
        emailNotifications: true,
        pushNotifications: false,
        newsUpdates: true,
        userActivity: true,
        weeklyReports: false,
    });

    const [systemSettings, setSystemSettings] = useState({
        maintenanceMode: false,
        userRegistration: true,
        autoBackup: true,
        twoFactorAuth: false,
    });

    const handleProfileUpdate = () => {
        toast({
            title: "Profile Updated",
            description: "Your profile information has been updated successfully",
        });
    };

    const handlePasswordChange = () => {
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            toast({
                title: "Error",
                description: "New passwords do not match",
                variant: "destructive",
            });
            return;
        }

        if (passwordData.newPassword.length < 6) {
            toast({
                title: "Error",
                description: "Password must be at least 6 characters",
                variant: "destructive",
            });
            return;
        }

        toast({
            title: "Password Changed",
            description: "Your password has been updated successfully",
        });

        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    };

    const handleNotificationUpdate = () => {
        toast({
            title: "Notifications Updated",
            description: "Your notification preferences have been saved",
        });
    };

    const handleSystemUpdate = () => {
        toast({
            title: "System Settings Updated",
            description: "System configuration has been updated",
        });
    };

    return (
        <div className="space-y-6">
            {/* ✅ RESPONSIVE HEADER */}
            <div className="mb-6">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Settings</h1>
                <p className="text-gray-500 mt-1 text-sm lg:text-base">Manage your account and system preferences</p>
            </div>

            {/* ✅ RESPONSIVE GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                {/* Profile Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base lg:text-lg">Profile Settings</CardTitle>
                        </div>
                        <CardDescription className="text-sm">Update your personal information</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                value={profileData.name}
                                onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <Label htmlFor="email">Email Address</Label>
                            <Input
                                id="email"
                                type="email"
                                value={profileData.email}
                                onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                                id="phone"
                                value={profileData.phone}
                                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                            />
                        </div>
                        <div>
                            <Label htmlFor="bio">Bio</Label>
                            <textarea
                                id="bio"
                                value={profileData.bio}
                                onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                                rows={3}
                                className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm"
                            />
                        </div>
                        <Button onClick={handleProfileUpdate} className="w-full">
                            <Save className="h-4 w-4 mr-2" />
                            Save Profile
                        </Button>
                    </CardContent>
                </Card>

                {/* Password Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Lock className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base lg:text-lg">Change Password</CardTitle>
                        </div>
                        <CardDescription className="text-sm">Update your account password</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="currentPassword">Current Password</Label>
                            <div className="relative">
                                <Input
                                    id="currentPassword"
                                    type={showPasswords.current ? "text" : "password"}
                                    value={passwordData.currentPassword}
                                    onChange={(e) =>
                                        setPasswordData({ ...passwordData, currentPassword: e.target.value })
                                    }
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPasswords({ ...showPasswords, current: !showPasswords.current })
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showPasswords.current ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="newPassword">New Password</Label>
                            <div className="relative">
                                <Input
                                    id="newPassword"
                                    type={showPasswords.new ? "text" : "password"}
                                    value={passwordData.newPassword}
                                    onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showPasswords.new ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                        <div>
                            <Label htmlFor="confirmPassword">Confirm New Password</Label>
                            <div className="relative">
                                <Input
                                    id="confirmPassword"
                                    type={showPasswords.confirm ? "text" : "password"}
                                    value={passwordData.confirmPassword}
                                    onChange={(e) =>
                                        setPasswordData({ ...passwordData, confirmPassword: e.target.value })
                                    }
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })
                                    }
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                                >
                                    {showPasswords.confirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>
                        <Button onClick={handlePasswordChange} className="w-full">
                            <Lock className="h-4 w-4 mr-2" />
                            Change Password
                        </Button>
                    </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Bell className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base lg:text-lg">Notification Preferences</CardTitle>
                        </div>
                        <CardDescription className="text-sm">Manage how you receive notifications</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">Email Notifications</p>
                                <p className="text-xs text-gray-500">Receive updates via email</p>
                            </div>
                            <Switch
                                checked={notifications.emailNotifications}
                                onCheckedChange={(checked) =>
                                    setNotifications({ ...notifications, emailNotifications: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">Push Notifications</p>
                                <p className="text-xs text-gray-500">Browser push notifications</p>
                            </div>
                            <Switch
                                checked={notifications.pushNotifications}
                                onCheckedChange={(checked) =>
                                    setNotifications({ ...notifications, pushNotifications: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">News Updates</p>
                                <p className="text-xs text-gray-500">Get notified of new articles</p>
                            </div>
                            <Switch
                                checked={notifications.newsUpdates}
                                onCheckedChange={(checked) =>
                                    setNotifications({ ...notifications, newsUpdates: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">User Activity</p>
                                <p className="text-xs text-gray-500">Alerts for user registrations</p>
                            </div>
                            <Switch
                                checked={notifications.userActivity}
                                onCheckedChange={(checked) =>
                                    setNotifications({ ...notifications, userActivity: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">Weekly Reports</p>
                                <p className="text-xs text-gray-500">Summary emails every week</p>
                            </div>
                            <Switch
                                checked={notifications.weeklyReports}
                                onCheckedChange={(checked) =>
                                    setNotifications({ ...notifications, weeklyReports: checked })
                                }
                            />
                        </div>
                        <Button onClick={handleNotificationUpdate} className="w-full">
                            <Save className="h-4 w-4 mr-2" />
                            Save Preferences
                        </Button>
                    </CardContent>
                </Card>

                {/* System Settings */}
                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-2">
                            <Shield className="h-5 w-5 text-primary" />
                            <CardTitle className="text-base lg:text-lg">System Settings</CardTitle>
                        </div>
                        <CardDescription className="text-sm">Configure system-wide options</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">Maintenance Mode</p>
                                <p className="text-xs text-gray-500">Temporarily disable public access</p>
                            </div>
                            <Switch
                                checked={systemSettings.maintenanceMode}
                                onCheckedChange={(checked) =>
                                    setSystemSettings({ ...systemSettings, maintenanceMode: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">User Registration</p>
                                <p className="text-xs text-gray-500">Allow new user signups</p>
                            </div>
                            <Switch
                                checked={systemSettings.userRegistration}
                                onCheckedChange={(checked) =>
                                    setSystemSettings({ ...systemSettings, userRegistration: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">Auto Backup</p>
                                <p className="text-xs text-gray-500">Daily automated backups</p>
                            </div>
                            <Switch
                                checked={systemSettings.autoBackup}
                                onCheckedChange={(checked) =>
                                    setSystemSettings({ ...systemSettings, autoBackup: checked })
                                }
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-sm">Two-Factor Authentication</p>
                                <p className="text-xs text-gray-500">Enhanced security for admins</p>
                            </div>
                            <Switch
                                checked={systemSettings.twoFactorAuth}
                                onCheckedChange={(checked) =>
                                    setSystemSettings({ ...systemSettings, twoFactorAuth: checked })
                                }
                            />
                        </div>
                        <Button onClick={handleSystemUpdate} className="w-full">
                            <Save className="h-4 w-4 mr-2" />
                            Save System Settings
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Danger Zone */}
            <Card className="border-red-200">
                <CardHeader>
                    <CardTitle className="text-red-600 text-base lg:text-lg">Danger Zone</CardTitle>
                    <CardDescription className="text-sm">Irreversible and destructive actions</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-red-200 rounded-lg">
                        <div>
                            <p className="font-medium text-sm">Clear All Cache</p>
                            <p className="text-xs text-gray-500">Remove all cached data</p>
                        </div>
                        <Button variant="outline" className="text-red-600 border-red-300 w-full sm:w-auto">
                            Clear Cache
                        </Button>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border border-red-200 rounded-lg">
                        <div>
                            <p className="font-medium text-sm">Reset to Default</p>
                            <p className="text-xs text-gray-500">Restore factory settings</p>
                        </div>
                        <Button variant="outline" className="text-red-600 border-red-300 w-full sm:w-auto">
                            Reset Settings
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default SettingsPage;