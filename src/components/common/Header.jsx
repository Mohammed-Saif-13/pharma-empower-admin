import { Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAdminAuth } from '@/hooks/useAdminAuth';

const Header = () => {
    const { user } = useAdminAuth();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 shadow-sm">
            {/* Left - Welcome Text (with space for hamburger on mobile) */}
            <div className="flex-1 min-w-0 pl-12 lg:pl-0">
                <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-800 truncate">
                    Welcome, {user?.name?.split(' ')[0] || 'Admin'}!
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 hidden sm:block">
                    Manage your platform with ease
                </p>
            </div>

            {/* Right - Actions */}
            <div className="flex items-center gap-2 sm:gap-3 lg:gap-4">
                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative hover:bg-gray-100 h-10 w-10">
                    <Bell className="h-5 w-5 text-gray-600" />
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-blue-600 border-2 border-white">
                        3
                    </Badge>
                </Button>

                {/* Profile - Responsive */}
                <div className="flex items-center gap-3">
                    {/* Profile Info - Hidden on mobile, shown on tablet+ */}
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-gray-700 truncate max-w-[150px]">
                            {user?.name || 'Administrator'}
                        </p>
                        <p className="text-xs text-gray-500 truncate max-w-[150px]">
                            {user?.email}
                        </p>
                    </div>

                    {/* Profile Avatar */}
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg flex-shrink-0">
                        <User className="h-5 w-5 text-white" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;