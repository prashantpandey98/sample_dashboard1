import { useState } from 'react';
import Grid from '@mui/material/Grid';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Typography } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';

const modals = [
  { key: 'info', label: 'Info Modal', title: 'Information', text: 'This is an informational dialog to notify users about important updates or changes.', color: '#4286f4' },
  { key: 'success', label: 'Success Modal', title: 'Success!', text: 'Your action has been completed successfully. All changes have been saved.', color: '#00d4aa' },
  { key: 'warning', label: 'Warning Modal', title: 'Warning', text: 'This action may have unintended consequences. Please review before proceeding.', color: '#fbc658' },
  { key: 'danger', label: 'Delete Confirmation', title: 'Confirm Delete', text: 'Are you sure you want to delete this item? This action cannot be undone.', color: '#f5365c' },
];

const Modals = () => {
  const [open, setOpen] = useState(null);

  return (
    <Box sx={{ width: '100%' }}>
      <PageHeader title="Modals" subtitle="Dialog and modal variations" />
      <Grid container spacing={3}>
        {modals.map((m) => (
          <Grid size={{ xs: 12, sm: 6 }} key={m.key}>
            <DashboardCard>
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>{m.label}</Typography>
                <Button variant="contained" onClick={() => setOpen(m.key)} sx={{ bgcolor: m.color, '&:hover': { opacity: 0.85, bgcolor: m.color } }}>
                  Open {m.label}
                </Button>
              </Box>
            </DashboardCard>
            <Dialog
              open={open === m.key}
              onClose={() => setOpen(null)}
              PaperProps={{ sx: { bgcolor: '#27293d', color: 'white', borderRadius: 2, border: '1px solid rgba(255,255,255,0.1)' } }}
            >
              <DialogTitle sx={{ fontWeight: 600, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>{m.title}</DialogTitle>
              <DialogContent sx={{ mt: 2 }}>
                <DialogContentText sx={{ color: 'rgba(255,255,255,0.7)' }}>{m.text}</DialogContentText>
              </DialogContent>
              <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button onClick={() => setOpen(null)} sx={{ color: 'rgba(255,255,255,0.5)' }}>Cancel</Button>
                <Button onClick={() => setOpen(null)} variant="contained" sx={{ bgcolor: m.color, '&:hover': { opacity: 0.85, bgcolor: m.color } }}>
                  Confirm
                </Button>
              </DialogActions>
            </Dialog>
          </Grid>
        ))}
      </Grid>
      <Footer />
    </Box>
  );
};

export default Modals;
