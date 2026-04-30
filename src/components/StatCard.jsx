import { Card, CardContent, Box, Typography, Button, Divider } from '@mui/material';

const StatCard = ({ icon: Icon, title, value, change, updateLabel, bgColor }) => (
  <Card
    sx={{
      bgcolor: '#27293d',
      color: 'white',
      borderRadius: 2,
      boxShadow: '0 0 20px rgba(0,0,0,0.2)',
      border: '1px solid rgba(255,255,255,0.05)',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': {
        transform: 'translateY(-5px)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      },
    }}
  >
    <CardContent>
      <Box sx={{ mb: 2 }}>
        <Box
          sx={{
            width: 50,
            height: 50,
            borderRadius: '50%',
            bgcolor: bgColor || 'rgba(255,255,255,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fbc658',
          }}
        >
          {Icon && <Icon sx={{ fontSize: 28 }} />}
        </Box>
      </Box>
      <Typography
        variant="body2"
        sx={{ color: 'rgba(255,255,255,0.6)', mb: 1, textTransform: 'uppercase', fontSize: '0.75rem' }}
      >
        {title}
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 600, mb: 2, fontSize: '1.8rem' }}>
        {value}
      </Typography>
      {change && (
        <Typography variant="body2" sx={{ color: '#00d4aa', fontWeight: 500, mb: 1.5 }}>
          {change}
        </Typography>
      )}
      {updateLabel && (
        <>
          <Divider sx={{ bgcolor: 'rgba(255,255,255,0.1)', my: 1.5 }} />
          <Button
            size="small"
            sx={{ color: '#fbc658', '&:hover': { bgcolor: 'rgba(251,198,88,0.1)' } }}
          >
            {updateLabel}
          </Button>
        </>
      )}
    </CardContent>
  </Card>
);

export default StatCard;
