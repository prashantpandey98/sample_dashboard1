import { Card, CardContent, Typography, Box } from '@mui/material';

const cardSx = {
  bgcolor: '#27293d',
  color: 'white',
  borderRadius: 2,
  boxShadow: '0 0 20px rgba(0,0,0,0.2)',
  border: '1px solid rgba(255,255,255,0.05)',
  height: '100%',
};

const DashboardCard = ({ title, subtitle, action, children, sx }) => (
  <Card sx={{ ...cardSx, ...sx }}>
    {(title || action) && (
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3, pt: 3, pb: 1 }}>
        <Box>
          {subtitle && (
            <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.5)', letterSpacing: 1 }}>
              {subtitle}
            </Typography>
          )}
          {title && (
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {title}
            </Typography>
          )}
        </Box>
        {action}
      </Box>
    )}
    <CardContent sx={{ px: 3, '&:last-child': { pb: 3 } }}>{children}</CardContent>
  </Card>
);

export default DashboardCard;
