import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';
import Avatar from '@mui/material/Avatar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Divider from '@mui/material/Divider';
import { User, Mail, Calendar, Award, BookOpen, Users, TrendingUp, Edit, Save, X } from 'lucide-react';

export function ProfilePage({ user }) {

  const [isEditing, setIsEditing] = useState(false);

  const [editedProfile, setEditedProfile] = useState({
    name: user?.name || 'User',
    email: user?.email || 'user@ecolearn.com',
    bio: 'Passionate about sustainable living and making a positive impact on the environment.',
    location: 'San Francisco, CA',
    website: 'https://myecojourney.com'
  });

  const stats = [
    { label: 'Lessons Completed', value: user?.lessonsCompleted || 12, icon: BookOpen, color: 'text-blue-600' },
    { label: 'Projects Joined', value: user?.projectsJoined || 5, icon: Users, color: 'text-green-600' },
    { label: 'Total Points', value: user?.totalPoints || 850, icon: TrendingUp, color: 'text-purple-600' },
    { label: 'Achievements', value: Math.floor((user?.totalPoints || 850) / 100), icon: Award, color: 'text-yellow-600' }
  ];

  const recentActivity = [
    { id: 1, type: 'lesson', title: 'Completed "Water Conservation Fundamentals"', date: '2 days ago', points: 50 },
    { id: 2, type: 'project', title: 'Joined "Community Garden Setup"', date: '5 days ago', points: 100 },
    { id: 3, type: 'achievement', title: 'Earned "Eco-Warrior Level 3" badge', date: '1 week ago', points: 200 },
    { id: 4, type: 'lesson', title: 'Completed "Solar Energy for Beginners"', date: '1 week ago', points: 75 }
  ];

  const achievements = [
    { id: 1, title: 'First Steps', description: 'Complete your first lesson', earned: true },
    { id: 2, title: 'Team Player', description: 'Join your first project', earned: true },
    { id: 3, title: 'Knowledge Seeker', description: 'Complete 10 lessons', earned: true },
    { id: 4, title: 'Eco Warrior', description: 'Earn 500 points', earned: true },
    { id: 5, title: 'Sustainability Master', description: 'Complete 25 lessons', earned: false },
    { id: 6, title: 'Community Leader', description: 'Lead a project', earned: false }
  ];

  const handleSaveProfile = () => {
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditedProfile({
      name: user?.name || 'User',
      email: user?.email || 'user@ecolearn.com',
      bio: 'Passionate about sustainable living and making a positive impact on the environment.',
      location: 'San Francisco, CA',
      website: 'https://myecojourney.com'
    });
    setIsEditing(false);
  };

  return (
    <Box component="main" sx={{ minHeight: '100%', py: 4, bgcolor: 'background.paper' }}>
      <Box sx={{ py: 2, px: { xs: 2, md: 4 } }}>

        <Card sx={{ mb: 3 }}>
          <CardContent sx={{ pt: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Avatar sx={{ width: 96, height: 96, bgcolor: 'success.light', color: 'success.dark' }}>
                  {(editedProfile.name || 'U')[0].toUpperCase()}
                </Avatar>

                {!isEditing ? (
                  <Box>
                    <Typography variant="h5" sx={{ mb: 0.5 }}>{editedProfile.name}</Typography>

                    <Box sx={{ display: 'flex', gap: 2, color: 'text.secondary', mb: 1 }}>
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><Mail className="h-4 w-4" /><Typography variant="body2">{editedProfile.email}</Typography></Box>
                      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}><Calendar className="h-4 w-4" /><Typography variant="body2">Joined {new Date(user?.joinDate || Date.now()).toLocaleDateString()}</Typography></Box>
                    </Box>

                    <Typography color="text.secondary" sx={{ maxWidth: 800 }}>{editedProfile.bio}</Typography>
                  </Box>
                ) : (
                  <Box sx={{ display: 'grid', gap: 2, minWidth: 280 }}>
                    <TextField id="name" label="Name" size="small" value={editedProfile.name} onChange={(e) => setEditedProfile({ ...editedProfile, name: e.target.value })} />
                    <TextField id="bio" label="Bio" size="small" value={editedProfile.bio} onChange={(e) => setEditedProfile({ ...editedProfile, bio: e.target.value })} />
                  </Box>
                )}

              </Box>

              <Box sx={{ display: 'flex', gap: 1 }}>
                {!isEditing ? (
                  <Button variant="outlined" startIcon={<Edit />} onClick={() => setIsEditing(true)}>Edit Profile</Button>
                ) : (
                  <>
                    <Button onClick={handleSaveProfile} variant="contained" startIcon={<Save /> } color="success">Save</Button>
                    <Button onClick={handleCancelEdit} variant="outlined" startIcon={<X />}>Cancel</Button>
                  </>
                )}
              </Box>

            </Box>
          </CardContent>
        </Card>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          {stats.map((stat, index) => {
            const IconComp = stat.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card>
                  <CardContent sx={{ p: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>{stat.value}</Typography>
                      </Box>
                      <Box>
                        <IconComp className={`h-8 w-8 ${stat.color}`} />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>

        <Grid container spacing={3}>

          <Grid item xs={12} lg={6}>
            <Card>
            <CardHeader title={<Typography sx={{ fontWeight: 700 }}>Recent Activity</Typography>} subheader={<Typography color="text.secondary">Your latest actions and achievements</Typography>} />
            <CardContent>
              <Box sx={{ display: 'grid', gap: 2 }}>
                {recentActivity.map((activity) => (
                  <Box key={activity.id} sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: 1, borderColor: 'divider', pb: 2 }}>
                    <Box sx={{ flex: 1 }}>
                      <Typography>{activity.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{activity.date}</Typography>
                    </Box>

                    <Chip label={`+${activity.points} pts`} color="primary" variant="outlined" />
                  </Box>
                ))}
              </Box>
            </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} lg={6}>
            <Card>
            <CardHeader title={<Typography sx={{ fontWeight: 700 }}>Achievements</Typography>} subheader={<Typography color="text.secondary">Badges and milestones you've earned</Typography>} />
            <CardContent>
              <Box sx={{ display: 'grid', gap: 2 }}>
                {achievements.map((achievement) => (
                  <Box key={achievement.id} sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2, borderRadius: 1, border: 1, borderColor: achievement.earned ? 'success.light' : 'divider', bgcolor: achievement.earned ? 'success.lighter' : 'background.default' }}>
                    <Award className="h-10 w-10" />

                    <Box sx={{ flex: 1 }}>
                      <Typography sx={{ color: achievement.earned ? 'text.primary' : 'text.secondary' }}>{achievement.title}</Typography>
                      <Typography variant="caption" color="text.secondary">{achievement.description}</Typography>
                    </Box>

                    {achievement.earned && <Chip label="Earned" color="success" />}
                  </Box>
                ))}
              </Box>
            </CardContent>
            </Card>
          </Grid>

        </Grid>
      </Box>
    </Box>
  );
}
