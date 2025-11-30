import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MuiBox from '@mui/material/Box';
import MuiGrid from '@mui/material/Grid';
import MuiTypography from '@mui/material/Typography';
import MUIButton from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Chip from '@mui/material/Chip';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { Leaf, ArrowRight, CheckCircle, Users, BookOpen, Award, Droplet, Zap, Recycle, TrendingUp, Star, Menu, X } from 'lucide-react';
import { Container } from './Container';

export function LandingPage() {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    { icon: BookOpen, title: 'Expert-Led Courses', description: 'Learn from industry experts with interactive lessons and real-world applications', color: 'from-blue-500 to-cyan-500' },
    { icon: Users, title: 'Community Projects', description: 'Join collaborative sustainability projects and make real impact in your community', color: 'from-green-500 to-emerald-500' },
    { icon: Award, title: 'Earn Certifications', description: 'Get recognized for your achievements with verified certificates and badges', color: 'from-purple-500 to-pink-500' },
    { icon: TrendingUp, title: 'Track Your Progress', description: 'Monitor your learning journey with detailed analytics and personalized insights', color: 'from-orange-500 to-red-500' }
  ];

  const stats = [
    { number: '50K+', label: 'Active Learners', icon: Users },
    { number: '200+', label: 'Expert Courses', icon: BookOpen },
    { number: '1M+', label: 'CO2 Saved (kg)', icon: Leaf },
    { number: '98%', label: 'Satisfaction', icon: Star }
  ];

  const topics = [
    { name: 'Water Conservation', icon: Droplet, color: 'bg-blue-500', lessons: 24 },
    { name: 'Renewable Energy', icon: Zap, color: 'bg-yellow-500', lessons: 32 },
    { name: 'Zero Waste', icon: Recycle, color: 'bg-green-500', lessons: 18 },
    { name: 'Sustainable Living', icon: Leaf, color: 'bg-emerald-500', lessons: 45 }
  ];

  return (
    <MuiBox component="main" sx={{ minHeight: '100vh', bgcolor: 'background.default', color: 'text.primary' }}>
      {/* Navigation */}
      <MuiBox component="nav" sx={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1200, transition: 'all .25s', bgcolor: scrolled ? 'rgba(255,255,255,0.95)' : 'transparent', backdropFilter: scrolled ? 'blur(8px)' : 'none', boxShadow: scrolled ? 2 : 'none' }}>
        <Container>
          <MuiBox sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.5 }}>
            <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }} onClick={() => navigate('/') }>
              <MuiBox sx={{ p: 1.25, borderRadius: 2, bgcolor: 'linear-gradient(135deg,#10B981,#059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Leaf />
              </MuiBox>
              <MuiTypography variant="h6" sx={{ fontWeight: 800, background: 'linear-gradient(90deg,#059669,#10B981)', WebkitBackgroundClip: 'text', color: 'transparent' }}>EcoLearn</MuiTypography>
            </MuiBox>

            <MuiBox sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2 }}>
              <MUIButton color="inherit" onClick={() => navigate('#features')} disableElevation sx={{ color: 'text.primary' }}>Features</MUIButton>
              <MUIButton color="inherit" onClick={() => navigate('#topics')} sx={{ color: 'text.primary' }}>Topics</MUIButton>
              <MUIButton color="inherit" onClick={() => navigate('#about')} sx={{ color: 'text.primary' }}>About</MUIButton>
              <MUIButton variant="text" onClick={() => navigate('/login')} sx={{ color: 'text.primary' }}>Sign In</MUIButton>
              <MUIButton variant="contained" color="primary" onClick={() => navigate('/signup')} endIcon={<ArrowRight />}>Get Started</MUIButton>
            </MuiBox>

            <MuiBox component="button" sx={{ display: { md: 'none' }, p: 1 }} onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </MuiBox>
          </MuiBox>
        </Container>

        {mobileMenuOpen && (
          <MuiBox sx={{ display: { md: 'none' }, bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
            <MuiBox sx={{ px: 2, py: 3, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <MUIButton onClick={() => navigate('#features')} color="inherit">Features</MUIButton>
              <MUIButton onClick={() => navigate('#topics')} color="inherit">Topics</MUIButton>
              <MUIButton onClick={() => navigate('#about')} color="inherit">About</MUIButton>
              <MUIButton onClick={() => navigate('/login')} variant="outlined">Sign In</MUIButton>
              <MUIButton onClick={() => navigate('/signup')} variant="contained">Get Started</MUIButton>
            </MuiBox>
          </MuiBox>
        )}
      </MuiBox>

      <MuiBox component="section" sx={{ position: 'relative', pt: { xs: 12, md: 16 }, pb: { xs: 8, md: 12 }, overflow: 'hidden' }}>
        <MuiBox sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#ecfdf5,#f0fdf4)', zIndex: -1 }} />
        <MuiBox sx={{ position: 'absolute', inset: 0, opacity: 0.04, zIndex: -1, backgroundImage: "url('/public/grid-pattern.png')" }} />

        <Container>
          <MuiGrid container spacing={6} alignItems="center">
            <MuiGrid item xs={12} lg={6}>
              <MuiBox sx={{ display: 'grid', gap: 3 }}>
                <Chip label="🌱 Join 50,000+ Eco Warriors" color="success" variant="outlined" sx={{ width: 'fit-content' }} />

                <MuiTypography variant="h2" sx={{ fontWeight: 900, lineHeight: 1.05 }}>
                  Learn to Live
                  <MuiTypography component="span" sx={{ display: 'block', background: 'linear-gradient(90deg,#10B981,#059669,#06b6d4)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Sustainably</MuiTypography>
                </MuiTypography>

                <MuiTypography variant="body1" color="text.secondary">Master sustainable living through interactive courses, join community projects, and make a real impact on our planet. Start your journey today.</MuiTypography>

                <MuiBox sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <MUIButton variant="contained" color="success" size="large" onClick={() => navigate('/signup')} endIcon={<ArrowRight />} sx={{ px: 4, py: 1.75, boxShadow: 4 }}>Start Learning Free</MUIButton>
                  <MUIButton variant="outlined" size="large" sx={{ px: 4, py: 1.75 }}>Watch Demo</MUIButton>
                </MuiBox>

                <MuiBox sx={{ display: 'flex', gap: 3, pt: 2 }}>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle />
                    <MuiTypography variant="body2" color="text.secondary">Free to start</MuiTypography>
                  </MuiBox>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle />
                    <MuiTypography variant="body2" color="text.secondary">No credit card</MuiTypography>
                  </MuiBox>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle />
                    <MuiTypography variant="body2" color="text.secondary">Cancel anytime</MuiTypography>
                  </MuiBox>
                </MuiBox>
              </MuiBox>
            </MuiGrid>

            <MuiGrid item xs={12} lg={6}>
              <MuiBox sx={{ position: 'relative' }}>
                <MuiBox sx={{ position: 'absolute', inset: 0, borderRadius: 3, background: 'linear-gradient(135deg,#34D399,#059669)', opacity: 0.12, filter: 'blur(18px)' }} />
                <ImageWithFallback src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800" alt="Sustainable Living" className="relative rounded-3xl shadow-2xl w-full" />

                <MuiBox sx={{ position: 'absolute', bottom: -24, left: -24, bgcolor: 'background.paper', borderRadius: 3, boxShadow: 6, p: 3 }}>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <MuiBox sx={{ bgcolor: 'success.lighter', p: 1.25, borderRadius: 2 }}>
                      <Award />
                    </MuiBox>

                    <MuiBox>
                      <MuiTypography sx={{ fontWeight: 800 }}>2,500+</MuiTypography>
                      <MuiTypography variant="caption" color="text.secondary">Certificates Earned</MuiTypography>
                    </MuiBox>
                  </MuiBox>
                </MuiBox>
              </MuiBox>
            </MuiGrid>
          </MuiGrid>
        </Container>
      </MuiBox>

      <section style={{ position: 'relative', paddingTop: 96, paddingBottom: 80, overflow: 'hidden' }}>
        <MuiBox sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#ecfdf5,#f0fdf4)', zIndex: -1 }} />
        <MuiBox sx={{ position: 'absolute', inset: 0, opacity: 0.05, zIndex: -1, backgroundImage: "url('/public/grid-pattern.png')" }} />

        <Container>
          <MuiGrid container spacing={6} alignItems="center">
            <MuiGrid item xs={12} lg={6}>
              <MuiBox sx={{ display: 'grid', gap: 3 }}>
                <Chip label="🌱 Join 50,000+ Eco Warriors" color="success" variant="outlined" sx={{ width: 'fit-content' }} />

                <MuiTypography variant="h2" sx={{ fontWeight: 900, lineHeight: 1.05 }}>
                  Learn to Live
                  <MuiTypography component="span" sx={{ display: 'block', background: 'linear-gradient(90deg,#10B981,#059669,#06b6d4)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Sustainably</MuiTypography>
                </MuiTypography>

                <MuiTypography variant="body1" color="text.secondary">Master sustainable living through interactive courses, join community projects, and make a real impact on our planet. Start your journey today.</MuiTypography>

                <MuiBox sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <MUIButton variant="contained" color="success" size="large" onClick={() => navigate('/signup')} endIcon={<ArrowRight />} sx={{ px: 4, py: 1.75, boxShadow: 4 }}>Start Learning Free</MUIButton>
                  <MUIButton variant="outlined" size="large" sx={{ px: 4, py: 1.75 }}>Watch Demo</MUIButton>
                </MuiBox>

                <MuiBox sx={{ display: 'flex', gap: 3, pt: 2 }}>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle />
                    <MuiTypography variant="body2" color="text.secondary">Free to start</MuiTypography>
                  </MuiBox>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle />
                    <MuiTypography variant="body2" color="text.secondary">No credit card</MuiTypography>
                  </MuiBox>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle />
                    <MuiTypography variant="body2" color="text.secondary">Cancel anytime</MuiTypography>
                  </MuiBox>
                </MuiBox>
              </MuiBox>
            </MuiGrid>

            <MuiGrid item xs={12} lg={6}>
              <MuiBox sx={{ position: 'relative' }}>
                <MuiBox sx={{ position: 'absolute', inset: 0, borderRadius: 3, background: 'linear-gradient(135deg,#34D399,#059669)', opacity: 0.12, filter: 'blur(18px)' }} />
                <ImageWithFallback src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800" alt="Sustainable Living" className="relative rounded-3xl shadow-2xl w-full" />

                <MuiBox sx={{ position: 'absolute', bottom: -24, left: -24, bgcolor: 'background.paper', borderRadius: 3, boxShadow: 6, p: 3 }}>
                  <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <MuiBox sx={{ bgcolor: 'success.lighter', p: 1.25, borderRadius: 2 }}>
                      <Award />
                    </MuiBox>

                    <MuiBox>
                      <MuiTypography sx={{ fontWeight: 800 }}>2,500+</MuiTypography>
                      <MuiTypography variant="caption" color="text.secondary">Certificates Earned</MuiTypography>
                    </MuiBox>
                  </MuiBox>
                </MuiBox>
              </MuiBox>
            </MuiGrid>
          </MuiGrid>
        </Container>
      </section>

      <section style={{ paddingTop: 64, paddingBottom: 64, background: 'transparent' }}>
        <Container>
          <MuiGrid container spacing={4}>
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <MuiGrid key={index} item xs={6} lg={3}>
                  <Paper elevation={0} sx={{ textAlign: 'center', p: 2 }}>
                    <MuiBox sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 64, height: 64, bgcolor: 'background.paper', borderRadius: 2, mb: 1 }}>
                      <Icon />
                    </MuiBox>
                    <MuiTypography variant="h4" sx={{ fontWeight: 800, mb: 0.5 }}>{stat.number}</MuiTypography>
                    <MuiTypography color="text.secondary">{stat.label}</MuiTypography>
                  </Paper>
                </MuiGrid>
              );
            })}
          </MuiGrid>
        </Container>
      </section>

      <section id="features" style={{ paddingTop: 96, paddingBottom: 96, background: 'linear-gradient(135deg,#f3f4f6,#ecfdf5)' }}>
        <Container>
          <div className="text-center mb-16">
            <Chip label="Features" color="success" variant="outlined" sx={{ display: 'inline-block', mb: 2 }} />
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and resources to accelerate your sustainable living journey
            </p>
          </div>

          <MuiGrid container spacing={3}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <MuiGrid item xs={12} md={6} key={index}>
                  <Paper elevation={2} sx={{ p: 4, borderRadius: 3, transition: 'transform .18s', '&:hover': { transform: 'translateY(-6px)' } }}>
                    <MuiBox sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                      <MuiBox sx={{ width: 56, height: 56, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'linear-gradient(135deg,#60a5fa,#06b6d4)', mr: 2 }}>
                        <Icon />
                      </MuiBox>
                      <MuiBox>
                        <MuiTypography variant="h6" sx={{ fontWeight: 700 }}>{feature.title}</MuiTypography>
                        <MuiTypography color="text.secondary" sx={{ mt: 1 }}>{feature.description}</MuiTypography>
                      </MuiBox>
                    </MuiBox>
                  </Paper>
                </MuiGrid>
              );
            })}
          </MuiGrid>
        </Container>
      </section>

      <section id="topics" style={{ paddingTop: 96, paddingBottom: 96 }}>
        <Container>
          <div className="text-center mb-16">
            <Chip label="Popular Topics" color="success" variant="outlined" sx={{ display: 'inline-block', mb: 2 }} />
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">
              What You'll Learn
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Explore diverse topics in sustainable living and environmental conservation
            </p>
          </div>

          <MuiGrid container spacing={3}>
            {topics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <MuiGrid item xs={12} sm={6} lg={3} key={index}>
                  <Paper elevation={1} sx={{ p: 3, borderRadius: 2, cursor: 'pointer', '&:hover': { boxShadow: 6 } }}>
                    <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <MuiBox sx={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 1.5, bgcolor: topic.color.replace('bg-', '') || '#DDD' }}>
                        <Icon />
                      </MuiBox>
                      <MuiBox>
                        <MuiTypography variant="subtitle1" sx={{ fontWeight: 700 }}>{topic.name}</MuiTypography>
                        <MuiTypography variant="caption" color="text.secondary">{topic.lessons} Lessons</MuiTypography>
                      </MuiBox>
                    </MuiBox>
                  </Paper>
                </MuiGrid>
              );
            })}
          </MuiGrid>
        </Container>
      </section>

      <section style={{ paddingTop: 96, paddingBottom: 96, background: 'linear-gradient(135deg,#059669,#10B981,#06b6d4)', color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <Container>
          <div style={{ width: '100%', paddingLeft: 16, paddingRight: 16, textAlign: 'center', position: 'relative', zIndex: 10 }}>
          <MuiTypography variant="h3" sx={{ fontWeight: 900, mb: 2 }}>
            Ready to Make a Difference?
          </MuiTypography>
          <MuiTypography variant="h6" sx={{ mb: 3, color: 'rgba(255,255,255,0.9)' }}>
            Join thousands of learners creating a sustainable future. Start your journey today.
          </MuiTypography>
          <MUIButton size="large" variant="contained" onClick={() => navigate('/signup')} sx={{ bgcolor: 'background.paper', color: 'success.main', boxShadow: 6, px: 4, py: 1.5 }}>Get Started Free <ArrowRight sx={{ ml: 1 }} /></MUIButton>
          </div>
        </Container>
      </section>

      <MuiBox component="footer" sx={{ bgcolor: 'grey.900', color: 'grey.300', py: 8 }}>
        <div className="w-full px-4">
          <Container>
            <MuiGrid container spacing={3} sx={{ mb: 4 }}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-2 rounded-xl">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold text-white">EcoLearn</span>
              </div>
              <p className="text-sm">Empowering sustainable living through education</p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Platform</h4>
              <div className="space-y-2 text-sm">
                <p className="hover:text-white cursor-pointer">Courses</p>
                <p className="hover:text-white cursor-pointer">Projects</p>
                <p className="hover:text-white cursor-pointer">Resources</p>
                <p className="hover:text-white cursor-pointer">Community</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <div className="space-y-2 text-sm">
                <p className="hover:text-white cursor-pointer">About</p>
                <p className="hover:text-white cursor-pointer">Blog</p>
                <p className="hover:text-white cursor-pointer">Careers</p>
                <p className="hover:text-white cursor-pointer">Contact</p>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Legal</h4>
              <div className="space-y-2 text-sm">
                <p className="hover:text-white cursor-pointer">Privacy</p>
                <p className="hover:text-white cursor-pointer">Terms</p>
                <p className="hover:text-white cursor-pointer">Security</p>
              </div>
            </div>
            </MuiGrid>
          </Container>
          <MuiBox sx={{ borderTop: 1, borderColor: 'grey.800', pt: 3, textAlign: 'center', fontSize: '0.875rem' }}>
            <MuiTypography>&copy; 2025 EcoLearn. All rights reserved.</MuiTypography>
          </MuiBox>
        </div>
      </MuiBox>
    </MuiBox>
  );
}
