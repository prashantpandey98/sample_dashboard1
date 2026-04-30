import Grid from '@mui/material/Grid';
import { Box, Typography } from '@mui/material';
import PublicIcon from '@mui/icons-material/Public';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { globalSales } from '../data/dummy';

const Maps = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Maps" subtitle="Geographic data visualization" />
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={12}>
        <DashboardCard title="World Map" subtitle="User Distribution">
          <Box
            sx={{
              height: 400,
              borderRadius: 2,
              bgcolor: 'rgba(255,255,255,0.03)',
              border: '1px dashed rgba(255,255,255,0.1)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 2,
            }}
          >
            <PublicIcon sx={{ fontSize: 80, color: 'rgba(255,255,255,0.15)' }} />
            <Typography variant="h6" sx={{ color: 'rgba(255,255,255,0.3)' }}>Interactive Map</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.2)' }}>
              Integrate with Mapbox, Google Maps, or Leaflet
            </Typography>
          </Box>
        </DashboardCard>
      </Grid>
    </Grid>
    <Grid container spacing={3}>
      {globalSales.slice(0, 4).map((loc) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={loc.country}>
          <DashboardCard>
            <Box sx={{ textAlign: 'center' }}>
              <Typography sx={{ fontSize: '2.5rem', mb: 1 }}>{loc.flag}</Typography>
              <Typography variant="subtitle2" sx={{ color: 'white', fontWeight: 600 }}>{loc.country}</Typography>
              <Typography variant="h5" sx={{ color: '#00d4aa', fontWeight: 600, mt: 1 }}>{loc.revenue}</Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)' }}>{loc.sales.toLocaleString()} sales</Typography>
            </Box>
          </DashboardCard>
        </Grid>
      ))}
    </Grid>
    <Footer />
  </Box>
);

export default Maps;
