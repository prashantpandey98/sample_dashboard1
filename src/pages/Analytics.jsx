import Grid from '@mui/material/Grid';
import { Box, Typography } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { revenueChart } from '../data/dummy';

const kpis = [
  { label: 'Total Revenue', value: '$42,580', change: '+12.5%', color: '#00d4aa' },
  { label: 'Total Expenses', value: '$26,708', change: '-3.2%', color: '#fd2d94' },
  { label: 'Net Profit', value: '$15,872', change: '+18.7%', color: '#fbc658' },
  { label: 'Avg. Order Value', value: '$284', change: '+5.1%', color: '#4286f4' },
];

const Analytics = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Analytics" subtitle="Revenue and expense insights" />
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {kpis.map((kpi) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={kpi.label}>
          <DashboardCard>
            <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.5)' }}>{kpi.label}</Typography>
            <Typography variant="h5" sx={{ fontWeight: 600, color: 'white', mt: 0.5 }}>{kpi.value}</Typography>
            <Typography variant="caption" sx={{ color: kpi.color, fontWeight: 600 }}>{kpi.change} vs last month</Typography>
          </DashboardCard>
        </Grid>
      ))}
    </Grid>
    <DashboardCard title="Revenue vs Expenses" subtitle="Monthly Breakdown">
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={revenueChart} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
          <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
          <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
          <Tooltip contentStyle={{ backgroundColor: '#27293d', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 4 }} labelStyle={{ color: 'white' }} />
          <Legend wrapperStyle={{ color: 'rgba(255,255,255,0.6)' }} />
          <Bar dataKey="revenue" fill="#00d4aa" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expenses" fill="#fd2d94" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </DashboardCard>
    <Footer />
  </Box>
);

export default Analytics;
