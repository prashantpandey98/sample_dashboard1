import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Collapse,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useLocation, useNavigate } from 'react-router-dom';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import TableChartIcon from '@mui/icons-material/TableChart';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import FolderIcon from '@mui/icons-material/Folder';
import ComponentsIcon from '@mui/icons-material/ViewAgenda';
import MapIcon from '@mui/icons-material/Map';
import { useSidebar } from '../context/useSidebar';
import { NAVBAR_HEIGHT } from './Navbar';

const EXPANDED_WIDTH = 240;
const COLLAPSED_WIDTH = 80;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  {
    text: 'Pages',
    icon: <FolderIcon />,
    nested: [
      { text: 'User Profile', icon: <PersonIcon />, path: '/profile' },
      { text: 'Billing', icon: <BarChartIcon />, path: '/billing' },
      { text: 'Timeline', icon: <BarChartIcon />, path: '/timeline' },
    ],
  },
  {
    text: 'Components',
    icon: <ComponentsIcon />,
    nested: [
      { text: 'Buttons', icon: <ComponentsIcon />, path: '/components/buttons' },
      { text: 'Modals', icon: <ComponentsIcon />, path: '/components/modals' },
      { text: 'Forms', icon: <ComponentsIcon />, path: '/components/forms' },
    ],
  },
  { text: 'Tables', icon: <TableChartIcon />, path: '/tables' },
  { text: 'Maps', icon: <MapIcon />, path: '/maps' },
  { text: 'Analytics', icon: <BarChartIcon />, path: '/analytics' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

const SidebarItem = ({ item, isOpen, level = 0, location, navigate, onNavigate }) => {
  const [expanded, setExpanded] = React.useState(false);
  const hasNested = item.nested && item.nested.length > 0;
  const isActive = item.path && location.pathname === item.path;
  const hasActiveChild = hasNested && item.nested.some((n) => location.pathname === n.path);

  const handleClick = () => {
    if (hasNested) {
      setExpanded(!expanded);
    } else if (item.path) {
      navigate(item.path);
      onNavigate?.();
    }
  };

  return (
    <>
      <ListItem
        button
        component="div"
        onClick={handleClick}
        sx={{
          pl: level > 0 ? 8 : 2,
          pr: 1,
          py: 1.5,
          mb: 0.5,
          borderRadius: 1,
          bgcolor: isActive || hasActiveChild ? 'rgba(255,255,255,0.1)' : 'inherit',
          '&:hover': { bgcolor: 'rgba(255,255,255,0.08)' },
          transition: 'all 0.2s',
          minHeight: 48,
          justifyContent: isOpen ? 'flex-start' : 'center',
          cursor: 'pointer',
        }}
      >
        <ListItemIcon
          sx={{
            color: isActive || hasActiveChild ? '#fbc658' : 'white',
            minWidth: isOpen ? 40 : 'auto',
            justifyContent: 'center',
          }}
        >
          {item.icon}
        </ListItemIcon>
        {isOpen && (
          <>
            <ListItemText
              primary={
                <Typography
                  sx={{
                    fontWeight: isActive || hasActiveChild ? 700 : 400,
                    color: isActive || hasActiveChild ? '#fbc658' : 'white',
                    fontSize: '0.95rem',
                  }}
                >
                  {item.text}
                </Typography>
              }
            />
            {hasNested && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                {expanded ? <ExpandLessIcon fontSize="small" /> : <ExpandMoreIcon fontSize="small" />}
              </Box>
            )}
          </>
        )}
      </ListItem>

      {hasNested && isOpen && (
        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {item.nested.map((nestedItem) => (
              <SidebarItem key={nestedItem.text} item={nestedItem} isOpen={isOpen} level={level + 1} location={location} navigate={navigate} onNavigate={onNavigate} />
            ))}
          </List>
        </Collapse>
      )}
    </>
  );
};

const SidebarContent = ({ isOpen, onNavigate }) => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      <Box
        sx={{
          flex: 1,
          overflow: 'auto',
          overflowX: 'hidden',
          '&::-webkit-scrollbar': { width: 6 },
          '&::-webkit-scrollbar-track': { bgcolor: 'rgba(255,255,255,0.05)' },
          '&::-webkit-scrollbar-thumb': { bgcolor: 'rgba(255,255,255,0.2)', borderRadius: 3 },
        }}
      >
        <List sx={{ pt: 1, px: isOpen ? 1.5 : 0.5 }}>
          {menuItems.map((item) => (
            <SidebarItem key={item.text} item={item} isOpen={isOpen} location={location} navigate={navigate} onNavigate={onNavigate} />
          ))}
        </List>
      </Box>

      {isOpen && (
        <Box
          sx={{
            p: 2,
            borderTop: '1px solid rgba(255,255,255,0.05)',
            fontSize: '0.75rem',
            color: 'rgba(255,255,255,0.4)',
            textAlign: 'center',
          }}
        >
          © {new Date().getFullYear()} Black Dashboard
        </Box>
      )}
    </Box>
  );
};

const drawerPaperBase = {
  boxSizing: 'border-box',
  bgcolor: '#222a42',
  color: 'white',
  borderRight: '1px solid rgba(255,255,255,0.05)',
  top: NAVBAR_HEIGHT,
  height: `calc(100% - ${NAVBAR_HEIGHT}px)`,
};

const Sidebar = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const { isExpanded, handleHover, isMobileOpen, toggleMobile } = useSidebar();

  if (isMobile) {
    return (
      <Drawer
        variant="temporary"
        open={isMobileOpen}
        onClose={toggleMobile}
        ModalProps={{ keepMounted: true }}
        sx={{ '& .MuiDrawer-paper': { ...drawerPaperBase, width: EXPANDED_WIDTH } }}
      >
        <SidebarContent isOpen onNavigate={toggleMobile} />
      </Drawer>
    );
  }

  const drawerWidth = isExpanded ? EXPANDED_WIDTH : COLLAPSED_WIDTH;

  return (
    <Drawer
      variant="permanent"
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        transition: 'width 0.3s',
        '& .MuiDrawer-paper': {
          ...drawerPaperBase,
          width: drawerWidth,
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          overflow: 'hidden',
        },
      }}
    >
      <SidebarContent isOpen={isExpanded} />
    </Drawer>
  );
};

export default Sidebar;
