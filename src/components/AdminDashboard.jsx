import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import LinearProgress from '@mui/material/LinearProgress';
import Divider from '@mui/material/Divider';
import { Users, BookOpen, FolderOpen, TrendingUp, UserPlus, Activity, AlertCircle, CheckCircle } from 'lucide-react';

export function AdminDashboard() {

  const [stats] = useState({
 totalUsers: 2847,
  activeUsers: 1923,
totalLessons: 156,
 totalProjects: 42,
completionRate: 68,
avgEngagement: 4.6
  });

  const [recentUsers] = useState([
    { id: 1, name: 'Sarah Johnson', email: 'sarah@example.com', joinDate: '2025-02-20', status: 'active' },
    { id: 2, name: 'Mike Chen', email: 'mike@example.com', joinDate: '2025-02-19', status: 'active' },
    { id: 3, name: 'Emma Wilson', email: 'emma@example.com', joinDate: '2025-02-18', status: 'pending' },
    { id: 4, name: 'David Kim', email: 'david@example.com', joinDate: '2025-02-17', status: 'active' },
    { id: 5, name: 'Lisa Brown', email: 'lisa@example.com', joinDate: '2025-02-16', status: 'inactive' }
  ]);

  const [contentStats] = useState([
    { type: 'Lessons', total: 156, published: 142, draft: 14, trend: '+12%' },
    { type: 'Projects', total: 42, published: 38, draft: 4, trend: '+8%' },
    { type: 'Resources', total: 89, published: 85, draft: 4, trend: '+15%' }
  ]);

  const [systemAlerts] = useState([
    { id: 1, type: 'info', message: 'System backup completed successfully', time: '2 hours ago' },
    { id: 2, type: 'warning', message: 'Server load is above 80%', time: '5 hours ago' },
    { id: 3, type: 'success', message: 'New lesson published: Solar Energy Basics', time: '1 day ago' }
  ]);

  const calculateGrowth = (current, previous) => {
    return ((current - previous) / previous * 100).toFixed(1);
  };

  const [tab, setTab] = useState('users');

  return (
    <Box component="main" sx={{ minHeight: '100%', py: 4, px: { xs: 2, md: 4 } }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>Admin Dashboard</Typography>
        <Typography color="text.secondary">Manage platform content, users, and analytics</Typography>
      </Box>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Total Users</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>{stats.totalUsers.toLocaleString()}</Typography>
                  <Typography variant="caption" color="success.main">+{calculateGrowth(stats.totalUsers, 2600)}% this month</Typography>
                </Box>
                <Users />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Active Users</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>{stats.activeUsers.toLocaleString()}</Typography>
                  <Typography variant="caption" color="text.secondary">{((stats.activeUsers / stats.totalUsers) * 100).toFixed(1)}% of total</Typography>
                </Box>
                <Activity />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Avg Engagement</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800 }}>{stats.avgEngagement}/5</Typography>
                  <Typography variant="caption" color="success.main">+0.3 from last month</Typography>
                </Box>
                <TrendingUp />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabs */}
      <Box sx={{ mb: 2 }}>
        <Tabs value={tab} onChange={(e, v) => setTab(v)} aria-label="admin-tabs">
          <Tab label="Users" value="users" />
          <Tab label="Content" value="content" />
          <Tab label="Analytics" value="analytics" />
          <Tab label="System Alerts" value="alerts" />
        </Tabs>
      </Box>

      {/* Users Tab */}
      {tab === 'users' && (
        <Card sx={{ mb: 2 }}>
          <CardHeader
            title={<Typography sx={{ fontWeight: 700 }}>Recent Users</Typography>}
            subheader={<Typography color="text.secondary">Newly registered users on the platform</Typography>}
            action={<Button startIcon={<UserPlus />}>Add User</Button>}
          />
          <CardContent>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {recentUsers.map((u) => (
                <Box key={u.id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: 1, borderColor: 'divider', pb: 1 }}>
                  <Box>
                    <Typography sx={{ fontWeight: 700 }}>{u.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{u.email}</Typography>
                    <Typography variant="caption" color="text.secondary">Joined {u.joinDate}</Typography>
                  </Box>

                  <Chip label={u.status} color={u.status === 'active' ? 'success' : u.status === 'pending' ? 'warning' : 'default'} variant={u.status === 'inactive' ? 'outlined' : 'filled'} />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Content Tab */}
      {tab === 'content' && (
        <Grid container spacing={2} sx={{ mb: 2 }}>
          {contentStats.map((c, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <Card>
                <CardHeader title={<Typography sx={{ fontWeight: 700 }}>{c.type}</Typography>} subheader={<Typography color="text.secondary">Content management overview</Typography>} />
                <CardContent>
                  <Box sx={{ display: 'grid', gap: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography color="text.secondary">Total</Typography><Typography>{c.total}</Typography></Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography color="text.secondary">Published</Typography><Typography color="success.main">{c.published}</Typography></Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}><Typography color="text.secondary">Draft</Typography><Typography color="warning.main">{c.draft}</Typography></Box>
                    <Divider />
                    <Typography variant="caption" color="success.main">{c.trend} growth</Typography>
                    <CardActions>
                      <Button fullWidth variant="outlined">Manage {c.type}</Button>
                    </CardActions>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Analytics Tab */}
      {tab === 'analytics' && (
        <Card sx={{ mb: 2 }}>
          <CardHeader title={<Typography sx={{ fontWeight: 700 }}>Platform Analytics</Typography>} subheader={<Typography color="text.secondary">Key metrics and performance indicators</Typography>} />
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Box sx={{ display: 'grid', gap: 2 }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Lesson Completion Rate</Typography>
                      <Typography variant="body2">{stats.completionRate}%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={stats.completionRate} sx={{ height: 8, borderRadius: 3 }} />
                  </Box>

                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Project Participation</Typography>
                      <Typography variant="body2">72%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={72} sx={{ height: 8, borderRadius: 3 }} color="primary" />
                  </Box>

                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2">Resource Downloads</Typography>
                      <Typography variant="body2">85%</Typography>
                    </Box>
                    <LinearProgress variant="determinate" value={85} sx={{ height: 8, borderRadius: 3 }} color="secondary" />
                  </Box>
                </Box>
              </Grid>

              <Grid item xs={12} md={6}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <Paper sx={{ p: 2 }}>
                      <Typography variant="body2" color="text.secondary">Average Session Duration</Typography>
                      <Typography variant="h6">24 min</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12}>
                    <Paper sx={{ p: 2 }}>
                      <Typography variant="body2" color="text.secondary">Daily Active Users</Typography>
                      <Typography variant="h6">1,245</Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={12}>
                    <Paper sx={{ p: 2 }}>
                      <Typography variant="body2" color="text.secondary">Monthly Growth</Typography>
                      <Typography variant="h6" color="success.main">+18.5%</Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      {tab === 'alerts' && (
        <Card>
          <CardHeader title={<Typography sx={{ fontWeight: 700 }}>System Alerts</Typography>} subheader={<Typography color="text.secondary">Recent system notifications and alerts</Typography>} />
          <CardContent>
            <Box sx={{ display: 'grid', gap: 2 }}>
              {systemAlerts.map((a) => (
                <Box key={a.id} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', borderBottom: 1, borderColor: 'divider', pb: 1 }}>
                  <Box sx={{ mt: 0.5 }}>
                    {a.type === 'info' && <AlertCircle />}
                    {a.type === 'warning' && <AlertCircle />}
                    {a.type === 'success' && <CheckCircle />}
                  </Box>

                  <Box sx={{ flex: 1 }}>
                    <Typography>{a.message}</Typography>
                    <Typography variant="caption" color="text.secondary">{a.time}</Typography>
                  </Box>

                  <Box>
                    <Button variant="text" size="small">Dismiss</Button>
                  </Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      )}
    </Box>
  );
}
