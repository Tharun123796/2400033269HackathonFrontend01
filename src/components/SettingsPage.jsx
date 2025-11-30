import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import SaveIcon from '@mui/icons-material/Save';
import { Bell, Lock, Globe, Eye } from 'lucide-react';

export function SettingsPage({ user }) {
  const navigate = useNavigate();
  
  
  const [settings, setSettings] = useState(() => ({
    
    emailNotifications: user?.preferences?.emailNotifications ?? true,
    projectUpdates: user?.preferences?.projectUpdates ?? true,
    lessonReminders: user?.preferences?.lessonReminders ?? true,
    weeklyDigest: user?.preferences?.weeklyDigest ?? false,

    profileVisibility: user?.preferences?.profileVisibility ?? 'public',
    showEmail: user?.preferences?.showEmail ?? false,
    showActivity: user?.preferences?.showActivity ?? true,

    language: user?.preferences?.language ?? 'en',
    theme: user?.preferences?.theme ?? 'light',
    timezone: user?.preferences?.timezone ?? 'America/Los_Angeles',

    twoFactorAuth: user?.preferences?.twoFactorAuth ?? false,
    sessionTimeout: user?.preferences?.sessionTimeout ?? '30'
  }));

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveSettings = () => {
    if (!user) {
      alert('You must be signed in to save settings.');
      return;
    }

    
    alert('Settings saved successfully!');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!user) {
      alert('You must be signed in to change your password.');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }
    if (passwordData.newPassword.length < 8) {
      alert('Password must be at least 8 characters long!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
  };

  return (
    <Box component="main" sx={{ minHeight: '100%', py: 4, width: '100%', p: { xs: 2, md: 4 } }}>
        {!user && (
          <Box sx={{ mb: 3, p: 2, borderRadius: 1, bgcolor: 'warning.light', border: '1px solid', borderColor: 'warning.main', color: 'warning.dark' }}>
            You are not signed in — settings are shown for preview. Sign in to save changes.
          </Box>
        )}

        <Box sx={{ mb: 3 }}>
          <Typography variant="h4" sx={{ mb: 0.5 }}>Settings</Typography>
          <Typography color="text.secondary">Manage your account preferences and settings</Typography>
        </Box>

        {/* Notifications */}
        <Card sx={{ mb: 3 }}>
          <CardHeader
            avatar={<Bell className="h-5 w-5" />}
            title={<Typography sx={{ fontWeight: 700 }}>Notifications</Typography>}
            subheader={<Typography color="text.secondary">Choose what updates you want to receive</Typography>}
          />
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Email Notifications</Typography>
                <Typography color="text.secondary" variant="body2">Receive email updates about your activity</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.emailNotifications} onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)} />} label="" />
              </Grid>

              <Grid item xs={12}><Divider /></Grid>

              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Project Updates</Typography>
                <Typography color="text.secondary" variant="body2">Get notified about project progress</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.projectUpdates} onChange={(e) => handleSettingChange('projectUpdates', e.target.checked)} />} label="" />
              </Grid>

              <Grid item xs={12}><Divider /></Grid>

              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Lesson Reminders</Typography>
                <Typography color="text.secondary" variant="body2">Reminders to continue your lessons</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.lessonReminders} onChange={(e) => handleSettingChange('lessonReminders', e.target.checked)} />} label="" />
              </Grid>

              <Grid item xs={12}><Divider /></Grid>

              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Weekly Digest</Typography>
                <Typography color="text.secondary" variant="body2">Summary of your weekly activity</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.weeklyDigest} onChange={(e) => handleSettingChange('weeklyDigest', e.target.checked)} />} label="" />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Privacy */}
        <Card sx={{ mb: 3 }}>
          <CardHeader
            avatar={<Eye className="h-5 w-5" />}
            title={<Typography sx={{ fontWeight: 700 }}>Privacy</Typography>}
            subheader={<Typography color="text.secondary">Control your privacy and data visibility</Typography>}
          />
          <CardContent>
            <Box sx={{ mb: 2 }}>
              <FormControl fullWidth size="small">
                <InputLabel id="profileVisibility-label">Profile Visibility</InputLabel>
                <Select labelId="profileVisibility-label" value={settings.profileVisibility} label="Profile Visibility" onChange={(e) => handleSettingChange('profileVisibility', e.target.value)}>
                  <MenuItem value="public">Public</MenuItem>
                  <MenuItem value="friends">Friends Only</MenuItem>
                  <MenuItem value="private">Private</MenuItem>
                </Select>
              </FormControl>
            </Box>

            <Divider sx={{ my: 1 }} />

            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Show Email Address</Typography>
                <Typography color="text.secondary" variant="body2">Display your email on your profile</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.showEmail} onChange={(e) => handleSettingChange('showEmail', e.target.checked)} />} label="" />
              </Grid>

              <Grid item xs={12}><Divider /></Grid>

              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Show Activity</Typography>
                <Typography color="text.secondary" variant="body2">Let others see your learning activity</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.showActivity} onChange={(e) => handleSettingChange('showActivity', e.target.checked)} />} label="" />
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Preferences */}
        <Card sx={{ mb: 3 }}>
          <CardHeader
            avatar={<Globe className="h-5 w-5" />}
            title={<Typography sx={{ fontWeight: 700 }}>Preferences</Typography>}
            subheader={<Typography color="text.secondary">Customize your experience</Typography>}
          />
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel id="language-label">Language</InputLabel>
                  <Select labelId="language-label" value={settings.language} label="Language" onChange={(e) => handleSettingChange('language', e.target.value)}>
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="es">Spanish</MenuItem>
                    <MenuItem value="fr">French</MenuItem>
                    <MenuItem value="de">German</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel id="theme-label">Theme</InputLabel>
                  <Select labelId="theme-label" value={settings.theme} label="Theme" onChange={(e) => handleSettingChange('theme', e.target.value)}>
                    <MenuItem value="light">Light</MenuItem>
                    <MenuItem value="dark">Dark</MenuItem>
                    <MenuItem value="system">System</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={4}>
                <FormControl fullWidth size="small">
                  <InputLabel id="timezone-label">Timezone</InputLabel>
                  <Select labelId="timezone-label" value={settings.timezone} label="Timezone" onChange={(e) => handleSettingChange('timezone', e.target.value)}>
                    <MenuItem value="America/Los_Angeles">Pacific Time</MenuItem>
                    <MenuItem value="America/Denver">Mountain Time</MenuItem>
                    <MenuItem value="America/Chicago">Central Time</MenuItem>
                    <MenuItem value="America/New_York">Eastern Time</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* Security */}
        <Card sx={{ mb: 3 }}>
          <CardHeader
            avatar={<Lock className="h-5 w-5" />}
            title={<Typography sx={{ fontWeight: 700 }}>Security</Typography>}
            subheader={<Typography color="text.secondary">Manage your account security</Typography>}
          />
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <Typography sx={{ fontWeight: 600 }}>Two-Factor Authentication</Typography>
                <Typography color="text.secondary" variant="body2">Add an extra layer of security</Typography>
              </Grid>
              <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <FormControlLabel control={<Switch checked={settings.twoFactorAuth} onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)} />} label="" />
              </Grid>

              <Grid item xs={12}><Divider /></Grid>

              <Grid item xs={12} md={6}>
                <Typography sx={{ fontWeight: 600 }}>Session Timeout (minutes)</Typography>
              </Grid>
              <Grid item xs={12} md={6} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <TextField id="sessionTimeout" type="number" size="small" value={settings.sessionTimeout} onChange={(e) => handleSettingChange('sessionTimeout', e.target.value)} />
              </Grid>

              <Grid item xs={12}><Divider /></Grid>

              <Grid item xs={12}>
                <Typography variant="h6" sx={{ mb: 1 }}>Change Password</Typography>
                <Box component="form" onSubmit={handleChangePassword} sx={{ display: 'grid', gap: 2 }}>
                  <TextField id="currentPassword" type="password" label="Current Password" size="small" value={passwordData.currentPassword} onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })} />
                  <TextField id="newPassword" type="password" label="New Password" size="small" value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} />
                  <TextField id="confirmPassword" type="password" label="Confirm New Password" size="small" value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} />
                  <Button type="submit" variant="outlined" disabled={!user}>Change Password</Button>
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button variant="outlined" onClick={() => navigate('/dashboard')}>Cancel</Button>
          <Button onClick={handleSaveSettings} variant="contained" startIcon={<SaveIcon />} disabled={!user} color="success">Save Settings</Button>
        </Box>
    </Box>
  );
}
