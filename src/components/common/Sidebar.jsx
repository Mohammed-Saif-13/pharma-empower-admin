import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navigationItems } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import { LogOut, Pill, Menu, X } from 'lucide-react';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { Button } from '@/components/ui/button';

const Sidebar = () => {
    const location = useLocation();
    const { logout } = useAdminAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const SidebarContent = () => (
        <>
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
                            onClick={(e) => {
                                if (item.disabled) {
                                    e.preventDefault();
                                } else {
                                    setIsMobileMenuOpen(false);
                                }
                            }}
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
        </>
    );

    return (
        <>
            {/* Mobile Menu Button */}
            <Button
                variant="outline"
                size="icon"
                className="lg:hidden fixed top-4 left-4 z-50 bg-white border-gray-300 hover:bg-gray-100"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
                {isMobileMenuOpen ? (
                    <X className="h-5 w-5 text-gray-900" />
                ) : (
                    <Menu className="h-5 w-5 text-gray-900" />
                )}
            </Button>

            {/* Desktop Sidebar */}
            <aside className="hidden lg:flex w-64 bg-slate-900 border-r border-slate-800 flex-col shadow-xl">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar */}
            {isMobileMenuOpen && (
                <>
                    {/* Overlay */}
                    <div
                        className="lg:hidden fixed inset-0 bg-black/50 z-40"
                        onClick={() => setIsMobileMenuOpen(false)}
                    />

                    {/* Sidebar Drawer */}
                    <aside className="lg:hidden fixed left-0 top-0 bottom-0 w-64 bg-slate-900 border-r border-slate-800 flex flex-col shadow-xl z-50 animate-in slide-in-from-left duration-300">
                        <SidebarContent />
                    </aside>
                </>
            )}
        </>
    );
};

export default Sidebar;