import Grid from '@mui/material/Grid';
import { Box, TextField, Button, Typography, Avatar, Divider } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { userProfile } from '../data/dummy';
import { inputSx } from '../styles/shared';

const field = (label, value) => (
  <Grid size={{ xs: 12, sm: 6 }} key={label}>
    <TextField fullWidth label={label} defaultValue={value} variant="outlined" size="small" sx={inputSx} />
  </Grid>
);

const UserProfile = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="User Profile" subtitle="Manage your account information" />
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 8 }}>
        <DashboardCard title="Edit Profile" action={<Button variant="contained" size="small" sx={{ bgcolor: '#fd2d94', '&:hover': { bgcolor: '#e0267f' } }}>Save</Button>}>
          <Grid container spacing={2.5}>
            {field('Company', userProfile.company)}
            {field('Username', userProfile.username)}
            {field('Email', userProfile.email)}
            {field('Role', userProfile.role)}
            {field('City', userProfile.city)}
            {field('Country', userProfile.country)}
            {field('Postal Code', userProfile.postalCode)}
            <Grid size={12}>
              <TextField
                fullWidth
                label="About Me"
                defaultValue={userProfile.about}
                multiline
                rows={4}
                variant="outlined"
                size="small"
                sx={inputSx}
              />
            </Grid>
          </Grid>
        </DashboardCard>
      </Grid>
      <Grid size={{ xs: 12, md: 4 }}>
        <DashboardCard>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', py: 2 }}>
            <Avatar sx={{ width: 100, height: 100, bgcolor: '#fbc658', color: '#222a42', fontSize: '2.5rem', fontWeight: 600, mb: 2 }}>
              JD
            </Avatar>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>{userProfile.name}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mb: 1 }}>{userProfile.role}</Typography>
            <Divider sx={{ width: '100%', bgcolor: 'rgba(255,255,255,0.1)', my: 2 }} />
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', px: 2 }}>
              {userProfile.about}
            </Typography>
          </Box>
        </DashboardCard>
      </Grid>
    </Grid>
    <Footer />
  </Box>
);

export default UserProfile;
