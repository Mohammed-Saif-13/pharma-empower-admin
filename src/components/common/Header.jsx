import { Bell, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAdminAuth } from '@/hooks/useAdminAuth';

const Header = () => {
    const { user } = useAdminAuth();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
            <div>
                <h2 className="text-xl font-semibold text-gray-800">
                    Welcome back, {user?.name || 'Admin'}!
                </h2>
                <p className="text-sm text-gray-500">
                    Manage your platform with ease
                </p>
            </div>

            <div className="flex items-center space-x-4">
                {/* Notifications */}
                <Button variant="ghost" size="icon" className="relative hover:bg-gray-100">
                    <Bell className="h-5 w-5 text-gray-600" />
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs bg-blue-600">
                        3
                    </Badge>
                </Button>

                {/* Profile */}
                <div className="flex items-center space-x-3 pl-4 border-l border-gray-200">
                    <div className="text-right">
                        <p className="text-sm font-medium text-gray-700">
                            {user?.name || 'Administrator'}
                        </p>
                        <p className="text-xs text-gray-500">{user?.email}</p>
                    </div>
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                        <User className="h-5 w-5 text-white" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;