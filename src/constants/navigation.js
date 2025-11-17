import { LayoutDashboard, Newspaper, Users, MessageSquare, BookOpen, Briefcase, Settings } from 'lucide-react';

export const navigationItems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'News Management',
    href: '/news',
    icon: Newspaper,
  },
  {
    title: 'User Management',
    href: '/users',
    icon: Users,
  },
  {
    title: 'Contact Submissions',
    href: '/contacts',
    icon: MessageSquare,
  },
  {
    title: 'Courses',
    href: '/courses',
    icon: BookOpen,
  },
  {
    title: 'Jobs',
    href: '/jobs',
    icon: Briefcase,
    // disabled: true, ← REMOVE KAR DIYA
  },
  {
    title: 'Settings',
    href: '/settings',
    icon: Settings,
    // disabled: true, ← REMOVE KAR DIYA
  },
];