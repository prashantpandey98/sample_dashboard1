import Grid from '@mui/material/Grid';
import { Box, Button } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';

const colors = [
  { label: 'Primary', bg: '#fd2d94' },
  { label: 'Success', bg: '#00d4aa' },
  { label: 'Warning', bg: '#fbc658' },
  { label: 'Info', bg: '#4286f4' },
  { label: 'Danger', bg: '#f5365c' },
];

const Buttons = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Buttons" subtitle="Button styles and variations" />
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard title="Filled Buttons">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {colors.map((c) => (
              <Button key={c.label} variant="contained" sx={{ bgcolor: c.bg, '&:hover': { opacity: 0.85, bgcolor: c.bg } }}>
                {c.label}
              </Button>
            ))}
          </Box>
        </DashboardCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard title="Outlined Buttons">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {colors.map((c) => (
              <Button key={c.label} variant="outlined" sx={{ borderColor: c.bg, color: c.bg, '&:hover': { borderColor: c.bg, bgcolor: `${c.bg}15` } }}>
                {c.label}
              </Button>
            ))}
          </Box>
        </DashboardCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard title="Buttons with Icons">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            <Button variant="contained" startIcon={<SendIcon />} sx={{ bgcolor: '#4286f4' }}>Send</Button>
            <Button variant="contained" startIcon={<CloudUploadIcon />} sx={{ bgcolor: '#00d4aa' }}>Upload</Button>
            <Button variant="contained" startIcon={<DeleteIcon />} sx={{ bgcolor: '#f5365c' }}>Delete</Button>
          </Box>
        </DashboardCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard title="Sizes">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>
            <Button size="small" variant="contained" sx={{ bgcolor: '#fd2d94' }}>Small</Button>
            <Button size="medium" variant="contained" sx={{ bgcolor: '#fd2d94' }}>Medium</Button>
            <Button size="large" variant="contained" sx={{ bgcolor: '#fd2d94' }}>Large</Button>
          </Box>
        </DashboardCard>
      </Grid>
    </Grid>
    <Footer />
  </Box>
);

export default Buttons;
