import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Chip from '@mui/material/Chip';
import LinearProgress from '@mui/material/LinearProgress';
import Paper from '@mui/material/Paper';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { LessonViewer } from './LessonViewer';
import { Search, Clock, CheckCircle, Star, Users, Filter, BookOpen, Award } from 'lucide-react';

export function LessonsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [tab, setTab] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  const [lessons, setLessons] = useState([
    {
      id: 1,
      title: 'Water Conservation Fundamentals',
      description: 'Master practical techniques to reduce water usage in your home and garden',
      instructor: 'Dr. Sarah Chen',
      category: 'Water',
      level: 'Beginner',
      duration: '2h 15m',
      lectures: 24,
      progress: 0,
      rating: 4.8,
      reviews: 1250,
      students: 12500,
      price: 'Free',
      bestseller: true,
      image: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=600',
      updated: '2025-01'
    },
    {
      id: 2,
      title: 'Solar Energy Systems Mastery',
      description: 'Complete guide to residential solar panels and renewable energy',
      instructor: 'Mike Rodriguez',
      category: 'Energy',
      level: 'Intermediate',
      duration: '3h 45m',
      lectures: 36,
      progress: 30,
      rating: 4.9,
      reviews: 980,
      students: 8900,
      price: 'Free',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600',
      updated: '2025-01'
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'Water', label: 'Water' },
    { value: 'Energy', label: 'Energy' },
    { value: 'Waste', label: 'Waste' },
    { value: 'Agriculture', label: 'Agriculture' },
    { value: 'Transport', label: 'Transport' }
  ];

  const levels = [
    { value: 'all', label: 'All Levels' },
    { value: 'Beginner', label: 'Beginner' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' }
  ];

  const filteredLessons = lessons.filter((l) => {
    const matchesSearch =
      l.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.instructor.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || l.category === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || l.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const myLearningLessons = lessons.filter((l) => l.progress > 0);
  const completedCount = lessons.filter((l) => l.progress === 100).length;

  const handleStartLesson = (lesson) => setSelectedLesson(lesson);

  const handleCompleteLesson = (id) => {
    setLessons((prev) => prev.map((l) => (l.id === id ? { ...l, progress: 100 } : l)));
    setSelectedLesson(null);
  };

  return (
    <Box sx={{ minHeight: '100%', bgcolor: 'background.paper' }}>
      <Box sx={{ py: 6, px: 3, bgcolor: 'linear-gradient(90deg,#7c3aed,#06b6d4)', color: 'white' }}>
        <Box maxWidth="1200px" sx={{ mx: 'auto' }}>
          <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Expand Your Knowledge</Typography>
          <Typography color="white" sx={{ opacity: 0.9, mb: 2 }}>Master sustainable living with courses from expert instructors</Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, maxWidth: 800 }}>
            <Search className="h-5 w-5 text-white" />
            <TextField fullWidth variant="filled" size="small" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search for courses, topics, or instructors..." sx={{ bgcolor: 'white', borderRadius: 3 }} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ px: 3, py: 4, maxWidth: 1200, mx: 'auto' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Tabs value={tab} onChange={(e, v) => setTab(v)} textColor="primary" indicatorColor="primary">
            <Tab label={`All Courses (${lessons.length})`} value="all" />
            <Tab label={`My Learning (${myLearningLessons.length})`} value="learning" />
            <Tab label={`Completed (${completedCount})`} value="completed" />
          </Tabs>

          <Box>
            <Button variant="outlined" onClick={() => setShowFilters(!showFilters)} startIcon={<Filter />}>Filters</Button>
          </Box>
        </Box>

        {showFilters && (
          <Paper sx={{ p: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
              <Typography sx={{ mr: 1, fontWeight: 600 }}>Category:</Typography>
              {categories.map((cat) => (
                <Chip key={cat.value} label={cat.label} color={selectedCategory === cat.value ? 'primary' : 'default'} onClick={() => setSelectedCategory(cat.value)} clickable />
              ))}

              <Box sx={{ width: '100%', height: 1 }} />

              <Typography sx={{ mr: 1, fontWeight: 600 }}>Level:</Typography>
              {levels.map((lvl) => (
                <Chip key={lvl.value} label={lvl.label} color={selectedLevel === lvl.value ? 'primary' : 'default'} onClick={() => setSelectedLevel(lvl.value)} clickable />
              ))}
            </Box>
          </Paper>
        )}

        <Box sx={{ mt: 2 }}>
          {(tab === 'all' || tab === 'learning') && (
            <Grid container spacing={3}>
              {filteredLessons.map((lesson) => (
                <Grid item xs={12} sm={6} lg={4} key={lesson.id}>
                  <LessonCard lesson={lesson} onStart={handleStartLesson} completed={lesson.progress === 100} />
                </Grid>
              ))}

              {filteredLessons.length === 0 && (
                <Grid item xs={12}><Paper sx={{ p: 4, textAlign: 'center' }}>No courses found</Paper></Grid>
              )}
            </Grid>
          )}

          {tab === 'completed' && (
            completedCount > 0 ? (
              <Grid container spacing={3}>
                {lessons.filter((l) => l.progress === 100).map((l) => (
                  <Grid item xs={12} sm={6} lg={4} key={l.id}><LessonCard lesson={l} completed onStart={handleStartLesson} /></Grid>
                ))}
              </Grid>
            ) : (
              <EmptyState icon={Award} title="No completed courses yet" desc="Complete a course to get your first certificate" />
            )
          )}
        </Box>
      </Box>

      {selectedLesson && (
        <LessonViewer lesson={selectedLesson} onClose={() => setSelectedLesson(null)} onComplete={handleCompleteLesson} />
      )}
    </Box>
  );
}



export function EmptyState({ icon, title, desc }) {
  const IconComp = icon;
  return (
    <Box sx={{ textAlign: 'center', py: 6 }}>
      <IconComp className="h-16 w-16 text-gray-300 mx-auto mb-4" />
      <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>{title}</Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{desc}</Typography>
      <Button onClick={() => document.querySelector('[value="all"]')?.click()} variant="contained">Browse Courses</Button>
    </Box>
  );
}

function LessonCard({ lesson, onStart, completed = false }) {
  return (
    <Card sx={{ cursor: 'pointer', transition: 'transform .18s', '&:hover': { transform: 'translateY(-6px)' } }}>
      <CardMedia component="div" sx={{ height: 160, position: 'relative' }}>
        <ImageWithFallback src={lesson.image} alt={lesson.title} className="w-full h-full object-cover" />

        {lesson.bestseller && <Chip label="Bestseller" color="warning" sx={{ position: 'absolute', top: 12, left: 12 }} />}

        {completed ? (
          <Box sx={{ position: 'absolute', top: 12, right: 12, bgcolor: 'success.main', color: 'white', borderRadius: 99, p: 1 }}>
            <CheckCircle className="h-5 w-5" />
          </Box>
        ) : lesson.progress > 0 ? (
          <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <LinearProgress variant="determinate" value={lesson.progress} sx={{ height: 8 }} />
          </Box>
        ) : null}
      </CardMedia>

      <CardContent>
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5 }}>{lesson.title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{lesson.description}</Typography>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mb: 1 }}>{lesson.instructor}</Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography sx={{ fontWeight: 700 }}>{lesson.rating}</Typography>
          <Box sx={{ display: 'flex', gap: 0.5 }}>
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${i < Math.floor(lesson.rating) ? 'text-amber-400' : 'text-gray-300'}`} />
            ))}
          </Box>
          <Typography variant="caption" color="text.secondary">({lesson.reviews.toLocaleString()})</Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><Clock className="h-4 w-4" /><Typography variant="caption">{lesson.duration}</Typography></Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}><BookOpen className="h-4 w-4" /><Typography variant="caption">{lesson.lectures} lectures</Typography></Box>
          </Box>
          <Chip label={lesson.level} variant="outlined" />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="caption" color="text.secondary"><Users className="h-4 w-4" /> {lesson.students.toLocaleString()} students</Typography>

          {completed ? (
            <Button variant="outlined" onClick={() => onStart(lesson)}>Review</Button>
          ) : (
            <Button variant="contained" onClick={() => onStart(lesson)}>{lesson.progress > 0 ? 'Continue' : 'Start Course'}</Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}


