import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import { LogOut, Pill } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Button } from '@/components/ui/button';

const Sidebar = () => {
    const location = useLocation();
    const { logout } = useAdminAuth();

    return (
        <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col shadow-xl">
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-slate-800">
                <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                        <Pill className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-lg font-bold text-white">PES Admin</h1>
                        <p className="text-xs text-slate-400">Pharma Empower</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
                {navigationItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                'flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                                isActive
                                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
                                    : item.disabled
                                        ? 'text-slate-500 cursor-not-allowed'
                                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            )}
                            onClick={(e) => item.disabled && e.preventDefault()}
                        >
                            <Icon className="h-5 w-5" />
                            <span>{item.title}</span>
                            {item.disabled && (
                                <span className="ml-auto text-xs bg-slate-800 text-slate-400 px-2 py-0.5 rounded">
                                    Soon
                                </span>
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Logout */}
            <div className="p-4 border-t border-slate-800">
                <Button
                    variant="ghost"
                    className="w-full justify-start text-red-400 hover:text-red-300 hover:bg-red-950/30"
                    onClick={logout}
                >
                    <LogOut className="h-5 w-5 mr-3" />
                    Logout
                </Button>
            </div>
        </aside>
    );
};

export default Sidebar;