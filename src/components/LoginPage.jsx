import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MuiBox from '@mui/material/Box';
import MuiGrid from '@mui/material/Grid';
import MUIButton from '@mui/material/Button';
import MuiTypography from '@mui/material/Typography';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import { ImageWithFallback } from './Image/ImageWithFallback';
import { Leaf, Mail, Lock, User, ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { Container } from './Container';

export function LoginPage({ onLogin, isSignup = false }) {
  const navigate = useNavigate();
  const [signupMode, setSignupMode] = useState(isSignup);

  return (
    <MuiBox component="main" sx={{ minHeight: '100vh', bgcolor: 'background.paper', py: { xs: 6, md: 12 } }}>
      <Container>
        <MuiGrid container spacing={4} alignItems="stretch">
          <MuiGrid item xs={12} lg={6}>
            <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, borderRadius: 3 }}>
              <Stack spacing={3} maxWidth={560} sx={{ mx: 'auto' }}>
                <MUIButton variant="text" startIcon={<ArrowLeft />} onClick={() => navigate('/')} sx={{ justifyContent: 'flex-start' }}>Back to Home</MUIButton>

                <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <MuiBox sx={{ p: 1.5, borderRadius: 2, background: 'linear-gradient(135deg,#10B981,#059669)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Leaf />
                  </MuiBox>
                  <MuiTypography variant="h4" sx={{ fontWeight: 900, background: 'linear-gradient(90deg,#10B981,#059669)', WebkitBackgroundClip: 'text', color: 'transparent' }}>EcoLearn</MuiTypography>
                </MuiBox>

                <MuiBox>
                  <MuiTypography variant="h5" sx={{ fontWeight: 800 }}>{signupMode ? 'Create Account' : 'Welcome Back'}</MuiTypography>
                  <MuiTypography color="text.secondary" sx={{ mt: 0.5 }}>{signupMode ? 'Start your sustainable living journey today' : 'Continue your journey towards sustainability'}</MuiTypography>
                </MuiBox>

                <Stack spacing={1}>
                  <MUIButton variant="outlined" startIcon={<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/></svg>} fullWidth aria-label="Continue with Google">Continue with Google</MUIButton>
                  <MUIButton variant="outlined" startIcon={<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>} fullWidth aria-label="Continue with GitHub">Continue with GitHub</MUIButton>
                </Stack>

                <MuiBox sx={{ position: 'relative', my: 1.5 }}>
                  <Divider />
                  <MuiBox sx={{ position: 'absolute', left: '50%', top: -10, transform: 'translateX(-50%)', bgcolor: 'background.paper', px: 1 }}>
                    <MuiTypography variant="caption" color="text.secondary">Or continue with email</MuiTypography>
                  </MuiBox>
                </MuiBox>

                <BoxForm onLogin={onLogin} isSignup={signupMode} setSignupMode={setSignupMode} />
              </Stack>
            </Paper>
          </MuiGrid>

          <MuiGrid item xs={12} lg={6} sx={{ display: { xs: 'none', lg: 'block' } }}>
            <Paper sx={{ height: '100%', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg,#10B981,#059669)', color: 'common.white', p: 6, borderRadius: 3 }}>
              <MuiBox sx={{ width: '100%' }}>
                <MuiTypography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>Join 50,000+ learners creating a sustainable future</MuiTypography>
                <MuiTypography sx={{ mb: 3 }}>Access expert-led courses, collaborate on real projects, and earn certifications</MuiTypography>

                <Stack spacing={2} sx={{ mt: 4 }}>
                  <FeatureRow title="200+ Expert Courses" subtitle="Learn from industry professionals" />
                  <FeatureRow title="Real-World Projects" subtitle="Make actual impact in your community" />
                  <FeatureRow title="Verified Certificates" subtitle="Earn recognized credentials" />
                </Stack>

                <MuiBox sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 4 }}>
                  <MuiBox sx={{ display: 'flex', gap: -2 }}>
                    {[1,2,3,4].map(i => (
                      <MuiBox key={i} sx={{ width: 48, height: 48, borderRadius: '50%', border: '4px solid', borderColor: 'success.main', bgcolor: 'rgba(255,255,255,0.12)' }} />
                    ))}
                  </MuiBox>
                  <MuiBox>
                    <MuiTypography sx={{ fontWeight: 700 }}>4.9/5</MuiTypography>
                    <MuiTypography variant="caption">From 10,000+ reviews</MuiTypography>
                  </MuiBox>
                </MuiBox>
              </MuiBox>
            </Paper>
          </MuiGrid>
        </MuiGrid>
      </Container>
    </MuiBox>
  );
}

function BoxForm({ onLogin, isSignup, setSignupMode }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!email) newErrors.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(email)) newErrors.email = 'Invalid email address';
    if (!password) newErrors.password = 'Password is required';
    if (isSignup && !name) newErrors.name = 'Full name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const userData = {
      id: 1,
      name: name || email.split('@')[0],
      email: email,
      totalPoints: 850,
      lessonsCompleted: 12,
      projectsJoined: 5,
      isAdmin: email === 'admin@ecolearn.com'
    };
    if (typeof onLogin === 'function') onLogin(userData);
    navigate('/app/dashboard');
  };

  return (
    <form onSubmit={handleSubmit} aria-label={isSignup ? 'Signup form' : 'Login form'}>
      <Stack spacing={2}>
        {isSignup && (
          <TextField label="Full name" value={name} onChange={(e) => setName(e.target.value)} fullWidth size="small" error={!!errors.name} helperText={errors.name} autoComplete="name" />
        )}
        <TextField label="Email address" value={email} onChange={(e) => setEmail(e.target.value)} fullWidth size="small" type="email" error={!!errors.email} helperText={errors.email} autoComplete="email" />

        <MuiBox sx={{ position: 'relative' }}>
          <TextField label="Password" value={password} onChange={(e) => setPassword(e.target.value)} fullWidth size="small" type={showPassword ? 'text' : 'password'} error={!!errors.password} helperText={errors.password} autoComplete={isSignup ? 'new-password' : 'current-password'} />
          <IconButton sx={{ position: 'absolute', right: 8, top: 8 }} onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
            {showPassword ? <EyeOff /> : <Eye />}
          </IconButton>
        </MuiBox>

        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <FormControlLabel control={<Checkbox size="small" />} label={<MuiTypography variant="body2">Remember me</MuiTypography>} />
          <MUIButton variant="text" size="small">Forgot password?</MUIButton>
        </Stack>

        <MUIButton type="submit" variant="contained" size="large" sx={{ py: 1.5 }}>{isSignup ? 'Create Account' : 'Sign In'}</MUIButton>

        <MuiTypography variant="body2" textAlign="center">
          {isSignup ? (
            <>Already have an account?{' '}<MUIButton variant="text" size="small" onClick={() => setSignupMode(false)}>Sign in</MUIButton></>
          ) : (
            <>Don't have an account?{' '}<MUIButton variant="text" size="small" onClick={() => setSignupMode(true)}>Sign up</MUIButton></>
          )}
        </MuiTypography>
      </Stack>
    </form>
  );
}

function FeatureRow({ title, subtitle }) {
  return (
    <MuiBox sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', bgcolor: 'rgba(255,255,255,0.04)', p: 2, borderRadius: 2, border: 1, borderColor: 'rgba(255,255,255,0.08)' }}>
      <MuiBox sx={{ width: 40, height: 40, borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(255,255,255,0.08)' }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
      </MuiBox>
      <MuiBox>
        <MuiTypography sx={{ fontWeight: 700 }}>{title}</MuiTypography>
        <MuiTypography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>{subtitle}</MuiTypography>
      </MuiBox>
    </MuiBox>
  );
}
