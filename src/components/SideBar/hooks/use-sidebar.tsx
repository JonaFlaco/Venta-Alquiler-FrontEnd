import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Divider } from "@mui/material"
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/context";
import { logout } from "../../../services/auth/login.service";
import LogoutButton from "../logout-button";
import { useState } from "react";
import {
  Event as EventIcon,
  Business as BusinessIcon
} from '@mui/icons-material';

interface UseSidebarProps {
  onClose?: () => void;
}

const UseSidebar = ({ onClose }: UseSidebarProps = {}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setUser, refreshUser, setOpenAlert } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const isActiveRoute = (path: string) => {
    return location.pathname === path;
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    if (onClose) {
      onClose();
    }
  };

  const getButtonStyle = (_path: string) => ({
    '&.Mui-selected': {
      backgroundColor: 'primary.light',
      '&:hover': {
        backgroundColor: 'primary.light',
      }
    }
  });

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      
      await logout();
      
      setUser(null);
      
      await refreshUser();
      
      setOpenAlert({
        open: true,
        type: "success",
        title: "Sesión cerrada exitosamente"
      });
      
      if (onClose) {
        onClose();
      }
      
      navigate('/');
      
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
      
      setOpenAlert({
        open: true,
        type: "error",
        title: "Error al cerrar sesión. Inténtalo de nuevo."
      });
      
      setUser(null);
      localStorage.clear();
      navigate('/');
      
    } finally {
      setIsLoggingOut(false);
    }
  };

  const sidebarAdminList = (
    <Box sx={{ width: 280, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main' }}>
        Panel de Administración
      </Typography>
      <Divider sx={{ mb: 2 }} />
      
      <List>
        <ListItem disablePadding sx={{ mb: 1 }}>
          <ListItemButton 
            onClick={() => handleNavigation('/appointments')}
            selected={isActiveRoute('/appointments')}
            sx={getButtonStyle('/appointments')}
          >
            <ListItemIcon>
              <EventIcon color={isActiveRoute('/appointments') ? 'primary' : 'inherit'} />
            </ListItemIcon>
            <ListItemText primary="Gestión de Citas" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding sx={{ mb: 1 }}>
          <ListItemButton 
            onClick={() => handleNavigation('/services')}
            selected={isActiveRoute('/services')}
            sx={getButtonStyle('/services')}
          >
            <ListItemIcon>
              <BusinessIcon color={isActiveRoute('/services') ? 'primary' : 'inherit'} />
            </ListItemIcon>
            <ListItemText primary="Gestión de Servicios" />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider sx={{ my: 2 }} />
      
      <List>
        <LogoutButton onLogout={handleLogout} isLoggingOut={isLoggingOut} />
      </List>
    </Box>
  );

  const sidebarUserList = (
    <Box sx={{ width: 280, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold', color: 'primary.main' }}>
        Panel de Usuario
      </Typography>
      <Divider sx={{ mb: 2 }} />
      
      <List>
        <ListItem disablePadding sx={{ mb: 1 }}>
          <ListItemButton 
            onClick={() => handleNavigation('/appointments')}
            selected={isActiveRoute('/appointments')}
            sx={getButtonStyle('/appointments')}
          >
            <ListItemIcon>
              <EventIcon color={isActiveRoute('/appointments') ? 'primary' : 'inherit'} />
            </ListItemIcon>
            <ListItemText primary="Mis Citas" />
          </ListItemButton>
        </ListItem>
      </List>

      <Divider sx={{ my: 2 }} />
      
      <List>
        <LogoutButton onLogout={handleLogout} isLoggingOut={isLoggingOut} />
      </List>
    </Box>
  );

  return {
    sidebarAdminList,
    sidebarUserList
  }
}

export default UseSidebar