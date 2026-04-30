import React, { useState } from 'react';
import Grid from '@mui/material/Grid';
import { Box, Typography, Switch, Divider, Button, TextField } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { inputSx } from '../styles/shared';

const notificationSettings = [
  { key: 'email', label: 'Email Notifications', desc: 'Receive email updates about account activity' },
  { key: 'push', label: 'Push Notifications', desc: 'Get push notifications on your devices' },
  { key: 'sms', label: 'SMS Notifications', desc: 'Receive text messages for critical alerts' },
  { key: 'marketing', label: 'Marketing Emails', desc: 'Receive promotional offers and newsletters' },
];

const Settings = () => {
  const [toggles, setToggles] = useState({ email: true, push: true, sms: false, marketing: false });

  return (
    <Box sx={{ width: '100%' }}>
      <PageHeader title="Settings" subtitle="Manage your preferences and account settings" />
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <DashboardCard title="Notifications" subtitle="Preferences">
            {notificationSettings.map((item, i) => (
              <React.Fragment key={item.key}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5 }}>
                  <Box>
                    <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>{item.label}</Typography>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>{item.desc}</Typography>
                  </Box>
                  <Switch
                    checked={toggles[item.key]}
                    onChange={() => setToggles((p) => ({ ...p, [item.key]: !p[item.key] }))}
                    sx={{ '& .Mui-checked': { color: '#00d4aa' }, '& .Mui-checked + .MuiSwitch-track': { bgcolor: '#00d4aa' } }}
                  />
                </Box>
                {i < notificationSettings.length - 1 && <Divider sx={{ bgcolor: 'rgba(255,255,255,0.05)' }} />}
              </React.Fragment>
            ))}
          </DashboardCard>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <DashboardCard title="Security" subtitle="Account">
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {['Current Password', 'New Password', 'Confirm New Password'].map((label) => (
                <TextField
                  key={label}
                  fullWidth
                  label={label}
                  type="password"
                  variant="outlined"
                  size="small"
                  sx={inputSx}
                />
              ))}
              <Button variant="contained" sx={{ bgcolor: '#fd2d94', '&:hover': { bgcolor: '#e0267f' }, alignSelf: 'flex-start' }}>
                Update Password
              </Button>
            </Box>
          </DashboardCard>
        </Grid>
      </Grid>
      <Footer />
    </Box>
  );
};

export default Settings;
