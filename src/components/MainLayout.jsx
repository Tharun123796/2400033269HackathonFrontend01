import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Container } from './Container';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

import { Dashboard } from './Dashboard';
import { LessonsPage } from './LessonsPage';
import { ProjectsPage } from './ProjectsPage';
import { ResourcesPage } from './ResourcesPage';
import { ProfilePage } from './ProfilePage';
import { AdminDashboard } from './AdminDashboard';

import {
  Home,
  BookOpen,
  Users,
  FolderOpen,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Leaf,
  LayoutDashboard
} from 'lucide-react';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import Tooltip from '@mui/material/Tooltip';

const DRAWER_WIDTH = 256; 

export function MainLayout({ user, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', path: '/app/dashboard', icon: Home },
    { name: 'Lessons', path: '/app/lessons', icon: BookOpen },
    { name: 'Projects', path: '/app/projects', icon: Users },
    { name: 'Resources', path: '/app/resources', icon: FolderOpen },
  ];

  if (user?.isAdmin) {
    navigation.push({ name: 'Admin', path: '/app/admin', icon: LayoutDashboard });
  }

  const isActive = (path) => location.pathname === path;

  const calculateLevel = (points) => Math.floor(points / 250) + 1;
  const currentLevel = calculateLevel(user?.totalPoints || 0);

  const DrawerContent = () => (
    <Box sx={{ width: DRAWER_WIDTH, height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
      <Box sx={{ mb: 2, p: 2, borderRadius: 3, border: 1, borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Avatar className="h-12 w-12 border-2 border-green-200">
              <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-600 text-white text-lg">
                {user?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>{user?.name || 'User'}</Typography>
              <Typography variant="caption" color="text.secondary">Eco Warrior</Typography>
            </Box>
          </Box>
          <Badge className="bg-green-600 text-white">L{currentLevel}</Badge>
        </Box>

        <Box sx={{ mt: 1 }}>
          <Typography variant="body2" color="text.secondary">Total Points</Typography>
          <Typography variant="h6" sx={{ color: 'success.main', fontWeight: 700 }}>{user?.totalPoints || 0}</Typography>
          <Box sx={{ height: 8, bgcolor: 'success.light', borderRadius: 99, mt: 1 }}>
            <Box sx={{ height: '100%', bgcolor: 'success.main', borderRadius: 99, width: `${((user?.totalPoints || 0) % 250) / 250 * 100}%` }} />
          </Box>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>{250 - ((user?.totalPoints || 0) % 250)} points to next level</Typography>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <List>
          {navigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path);
            return (
              <ListItem key={item.path} disablePadding>
                <ListItemButton
                  onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                  sx={{ borderRadius: 2, mb: 1, bgcolor: active ? 'primary.main' : 'transparent', color: active ? 'primary.contrastText' : 'text.primary' }}
                >
                  <ListItemIcon sx={{ color: active ? 'inherit' : 'text.primary', minWidth: 38 }}>
                    <Icon className="h-5 w-5" />
                  </ListItemIcon>
                  <ListItemText primary={item.name} primaryTypographyProps={{ fontWeight: 600 }} />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Box>

      <Divider sx={{ my: 1 }} />

      <Box sx={{ display: 'flex', gap: 1, mt: 1, flexDirection: 'column' }}>
        <Button onClick={() => navigate('/app/profile')} variant="ghost" className="w-full">Settings</Button>
        <Button
          onClick={() => {
            onLogout();
            navigate('/');
          }}
          variant="danger"
          className="w-full"
        >
          Logout
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh' }}>
      <CssBaseline />

      <AppBar position="fixed" color="inherit" elevation={1} sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Container sx={{ display: 'flex', alignItems: 'center', px: { xs: 2, sm: 3, lg: 4 } }}>
          <Toolbar disableGutters sx={{ width: '100%', display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <IconButton color="inherit" edge="start" onClick={() => setSidebarOpen(!sidebarOpen)} sx={{ display: { lg: 'none' } }}>
                {sidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </IconButton>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={() => navigate('/app/dashboard')}>
                <Box sx={{ background: 'linear-gradient(135deg,#10B981,#059669)', p: 0.6, borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Leaf className="h-6 w-6 text-white" />
                </Box>
                <Typography variant="h6" sx={{ fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>EcoLearn</Typography>
              </Box>

              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1, ml: 3 }}>
                {navigation.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <Button key={item.path} onClick={() => navigate(item.path)} variant={active ? 'contained' : 'ghost'} className={active ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-gray-100'}>
                      <Icon className="h-4 w-4 mr-2" />
                      <span className="hidden lg:inline">{item.name}</span>
                    </Button>
                  );
                })}
              </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Tooltip title="Notifications">
                <IconButton size="large"><Bell className="h-5 w-5" /></IconButton>
              </Tooltip>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, cursor: 'pointer' }} onClick={() => navigate('/app/profile')}>
                <Avatar className="h-9 w-9 border-2 border-green-200">
                  <AvatarFallback className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">{user?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>

                <Box sx={{ display: { xs: 'none', md: 'block' }, textAlign: 'left' }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{user?.name || 'User'}</Typography>
                  <Typography variant="caption" color="text.secondary">Level {currentLevel}</Typography>
                </Box>
              </Box>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        variant="temporary"
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{ display: { xs: 'block', lg: 'none' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH } }}
      >
        <DrawerContent />
      </Drawer>

      {/* Permanent drawer */}
      <Drawer variant="permanent" sx={{ display: { xs: 'none', lg: 'block' }, '& .MuiDrawer-paper': { width: DRAWER_WIDTH, boxSizing: 'border-box' } }} open>
        <DrawerContent />
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1, width: '100%', ml: { lg: `${DRAWER_WIDTH}px` }, pt: 10 }}>
        <Container>
          <Routes>
            <Route path="dashboard" element={<Dashboard user={user} />} />
            <Route path="lessons" element={<LessonsPage user={user} />} />
            <Route path="projects" element={<ProjectsPage user={user} />} />
            <Route path="resources" element={<ResourcesPage user={user} />} />
            <Route path="profile" element={<ProfilePage user={user} />} />
            {user?.isAdmin && <Route path="admin" element={<AdminDashboard user={user} />} />}
            <Route path="*" element={<Dashboard user={user} />} />
          </Routes>
        </Container>
      </Box>
    </Box>
  );
}
