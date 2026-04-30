import { Box, Typography, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router-dom';

const PageHeader = ({ title, subtitle }) => {
  const navigate = useNavigate();

  return (
    <Box sx={{ mb: 4 }}>
      <Button
        startIcon={<ArrowBackIcon />}
        onClick={() => navigate('/dashboard')}
        sx={{ color: 'rgba(255,255,255,0.6)', mb: 2, '&:hover': { color: '#fbc658' } }}
      >
        Back to Dashboard
      </Button>
      <Typography variant="h4" sx={{ fontWeight: 300, color: 'white' }}>
        {title}
      </Typography>
      {subtitle && (
        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.5)', mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default PageHeader;
