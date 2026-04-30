import { Box, Typography } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { timelineEvents } from '../data/dummy';

const Timeline = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Timeline" subtitle="Project milestones and activity log" />
    <DashboardCard title="Project Timeline" subtitle="Recent Activity">
      <Box sx={{ position: 'relative', pl: 4, '&::before': { content: '""', position: 'absolute', left: 12, top: 0, bottom: 0, width: 2, bgcolor: 'rgba(255,255,255,0.08)' } }}>
        {timelineEvents.map((event, i) => (
          <Box key={i} sx={{ position: 'relative', mb: 4, '&:last-child': { mb: 0 } }}>
            <Box sx={{ position: 'absolute', left: -28, top: 4, width: 14, height: 14, borderRadius: '50%', bgcolor: event.color, border: '3px solid #27293d' }} />
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.4)' }}>{event.date}</Typography>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'white', mt: 0.5 }}>{event.title}</Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mt: 0.5 }}>{event.description}</Typography>
          </Box>
        ))}
      </Box>
    </DashboardCard>
    <Footer />
  </Box>
);

export default Timeline;
