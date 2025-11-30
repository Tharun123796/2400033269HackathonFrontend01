import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { 
  Home, 
  BookOpen, 
  Users, 
  FileText, 
  User, 
  Settings,
  Shield,
  LogOut,
  Leaf
} from 'lucide-react';

export function Sidebar({ currentPage, userRole, onLogout }) {
  const navigate = useNavigate();

  const userNavItems = [
    { id: 'dashboard', label: 'Home', icon: Home, path: '/dashboard' },
    { id: 'lessons', label: 'Lessons', icon: BookOpen, path: '/lessons' },
    { id: 'projects', label: 'Projects', icon: Users, path: '/projects' },
    { id: 'resources', label: 'Resources', icon: FileText, path: '/resources' },
  ];

  const adminNavItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
    { id: 'admin', label: 'Admin Panel', icon: Shield, path: '/admin' },
    { id: 'lessons', label: 'Lessons', icon: BookOpen, path: '/lessons' },
    { id: 'projects', label: 'Projects', icon: Users, path: '/projects' },
    { id: 'resources', label: 'Resources', icon: FileText, path: '/resources' },
  ];

  const navItems = userRole === 'admin' ? adminNavItems : userNavItems;

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border h-screen flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <div className="flex items-center space-x-2">
          <Leaf className="h-8 w-8 text-green-600" />
          <span className="text-xl font-medium text-sidebar-foreground">EcoLearn</span>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                className={`w-full justify-start ${
                  isActive 
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                    : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
                }`}
                onClick={() => handleNavigation(item.path)}
              >
                <Icon className="h-4 w-4 mr-3" />
                {item.label}
              </Button>
            );
          })}
        </div>

        <Separator className="my-4 bg-sidebar-border" />

        <div className="space-y-2">
          <Button
            variant={currentPage === 'profile' ? "default" : "ghost"}
            className={`w-full justify-start ${
              currentPage === 'profile'
                ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
            onClick={() => handleNavigation('/profile')}
          >
            <User className="h-4 w-4 mr-3" />
            Profile
          </Button>
          <Button
            variant={currentPage === 'settings' ? "default" : "ghost"}
            className={`w-full justify-start ${
              currentPage === 'settings'
                ? 'bg-sidebar-primary text-sidebar-primary-foreground' 
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            }`}
            onClick={() => handleNavigation('/settings')}
          >
            <Settings className="h-4 w-4 mr-3" />
            Settings
          </Button>
        </div>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          variant="ghost"
          className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          onClick={() => {
            onLogout();
            navigate('/');
          }}
        >
          <LogOut className="h-4 w-4 mr-3" />
          Logout
        </Button>
      </div>
    </div>
  );
}