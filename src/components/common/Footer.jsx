import { Box, Typography, Link } from '@mui/material';

const Footer = () => (
  <Box
    component="footer"
    sx={{
      py: 3,
      px: { xs: 2, md: 3 },
      mt: 'auto',
      borderTop: '1px solid rgba(255,255,255,0.05)',
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 2,
    }}
  >
    <Box sx={{ display: 'flex', gap: 3 }}>
      {['About', 'Blog', 'Licenses'].map((item) => (
        <Link key={item} href="#" underline="hover" sx={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.85rem', '&:hover': { color: '#fbc658' } }}>
          {item}
        </Link>
      ))}
    </Box>
    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.4)' }}>
      © {new Date().getFullYear()} Black Dashboard — Made with ♥ for a better web
    </Typography>
  </Box>
);

export default Footer;
