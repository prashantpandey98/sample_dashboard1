import { Box, CssBaseline } from '@mui/material';
import Sidebar from '../components/Sidebar';
import Navbar, { NAVBAR_HEIGHT } from '../components/Navbar';

const MainLayout = ({ children }) => (
  <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: '#1a1e2e' }}>
    <CssBaseline />
    <Navbar />
    <Sidebar />
    <Box
      component="main"
      sx={{
        flex: 1,
        minWidth: 0,
        mt: `${NAVBAR_HEIGHT}px`,
        p: { xs: 2, md: 3 },
        overflow: 'auto',
      }}
    >
      {children}
    </Box>
  </Box>
);

export default MainLayout;
