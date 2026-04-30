import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Avatar,
  useMediaQuery,
  Collapse,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useLocation } from 'react-router-dom';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import SettingsIcon from '@mui/icons-material/Settings';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SearchIcon from '@mui/icons-material/Search';
import LogoutIcon from '@mui/icons-material/Logout';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { useSidebar } from '../context/useSidebar';

const NAVBAR_HEIGHT = 70;

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/profile': 'User Profile',
  '/billing': 'Billing',
  '/timeline': 'Timeline',
  '/tables': 'Tables',
  '/analytics': 'Analytics',
  '/maps': 'Maps',
  '/settings': 'Settings',
  '/components/buttons': 'Buttons',
  '/components/modals': 'Modals',
  '/components/forms': 'Forms',
};

const Navbar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { isOpen, toggle, isMobileOpen, toggleMobile } = useSidebar();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const sidebarOpen = isMobile ? isMobileOpen : isOpen;
  const pageTitle = pageTitles[location.pathname] || 'Dashboard';

  const handleSidebarToggle = () => {
    isMobile ? toggleMobile() : toggle();
  };

  const mobileMenuItems = [
    { icon: <SearchIcon />, label: 'Search' },
    { icon: <NotificationsIcon />, label: 'Notifications' },
    { icon: <SettingsIcon />, label: 'Settings' },
    { icon: <LogoutIcon />, label: 'Log Out' },
  ];

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: (t) => t.zIndex.drawer + 1,
        bgcolor: mobileMenuOpen && isMobile ? '#ffffff' : '#27293d',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        transition: 'background-color 0.3s',
        height: NAVBAR_HEIGHT,
      }}
    >
      <Toolbar sx={{ minHeight: NAVBAR_HEIGHT }}>
        <IconButton
          onClick={handleSidebarToggle}
          sx={{
            mr: 2,
            color: mobileMenuOpen && isMobile ? '#27293d' : 'white',
            '&:hover': { bgcolor: mobileMenuOpen && isMobile ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.1)' },
          }}
        >
          {sidebarOpen ? <MenuOpenIcon /> : <MenuIcon />}
        </IconButton>
        <Typography
          variant="h6"
          noWrap
          sx={{
            fontWeight: 600,
            color: mobileMenuOpen && isMobile ? '#27293d' : 'white',
            textTransform: 'uppercase',
            letterSpacing: 1,
          }}
        >
          {pageTitle}
        </Typography>
        <Box sx={{ flexGrow: 1 }} />

        {!isMobile && (
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
              <SearchIcon />
            </IconButton>
            <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
              <NotificationsIcon />
            </IconButton>
            <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
              <SettingsIcon />
            </IconButton>
            <IconButton color="inherit" sx={{ '&:hover': { bgcolor: 'rgba(255,255,255,0.1)' } }}>
              <LogoutIcon />
            </IconButton>
            <Avatar sx={{ ml: 1, width: 36, height: 36, bgcolor: '#fbc658', color: '#222a42', fontWeight: 600, fontSize: '0.85rem' }}>
              JD
            </Avatar>
          </Box>
        )}

        {isMobile && (
          <IconButton
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            sx={{
              color: mobileMenuOpen ? '#27293d' : 'white',
              '&:hover': { bgcolor: mobileMenuOpen ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.1)' },
            }}
          >
            <MoreVertIcon />
          </IconButton>
        )}
      </Toolbar>

      {isMobile && (
        <Collapse in={mobileMenuOpen}>
          <List sx={{ px: 2, pb: 1, bgcolor: '#ffffff' }}>
            {mobileMenuItems.map((item) => (
              <ListItem
                button
                component="div"
                key={item.label}
                sx={{ borderRadius: 1, mb: 0.5, '&:hover': { bgcolor: 'rgba(0,0,0,0.05)' } }}
              >
                <ListItemIcon sx={{ color: '#27293d', minWidth: 40 }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} sx={{ '& .MuiTypography-root': { color: '#27293d', fontWeight: 500 } }} />
              </ListItem>
            ))}
          </List>
        </Collapse>
      )}
    </AppBar>
  );
};

export { NAVBAR_HEIGHT };
export default Navbar;
