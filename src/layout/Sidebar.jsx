import logo from "../assets/logo.png";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Divider,
  Avatar,
  Box,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import GroupsIcon from "@mui/icons-material/Groups";
import BusinessIcon from "@mui/icons-material/Business";

import { Link, useLocation } from "react-router-dom";

const drawerWidth = 260;

const menuItems = [
  {
    text: "Student Profile",
    icon: <PersonIcon />,
    path: "/student",
  },
  {
    text: "Alumni Profile",
    icon: <GroupsIcon />,
    path: "/alumni",
  },
  {
    text: "Startup Profile",
    icon: <BusinessIcon />,
    path: "/startup",
  },
];

function Sidebar() {
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "#E6EDD8",
          color: "#1B1F5E",
          borderRight: "2px solid #C8102E",
        },
      }}
    >
      <Toolbar />

      {/* Logo Section */}
      <Box
        sx={{
          textAlign: "center",
          py: 3,
        }}
      >
        <Avatar
          src={logo}
          alt="MCC Logo"
          sx={{
            width: 90,
            height: 90,
            margin: "0 auto",
            mb: 2,
          }}
        />

        <Typography
          variant="h6"
          sx={{
            fontWeight: "bold",
            color: "#1B1F5E",
          }}
        >
          MCC MRF
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#C8102E",
          }}
        >
          Innovation Ecosystem
        </Typography>
      </Box>

      <Divider sx={{ backgroundColor: "#C8102E" }} />

      <List sx={{ mt: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.text}
            component={Link}
            to={item.path}
            selected={location.pathname === item.path}
            sx={{
              mx: 1.5,
              my: 0.5,
              borderRadius: 2,
              color: "#1B1F5E",

              "&.Mui-selected": {
                backgroundColor: "#C8102E",
                color: "#ffffff",
              },

              "&.Mui-selected .MuiListItemIcon-root": {
                color: "#ffffff",
              },

              "&:hover": {
                backgroundColor: "#C8102E",
                color: "#ffffff",
              },

              "&:hover .MuiListItemIcon-root": {
                color: "#ffffff",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "#1B1F5E",
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText
              primary={item.text}
              primaryTypographyProps={{
                fontSize: 16,
                fontWeight: 600,
              }}
            />
          </ListItemButton>
        ))}
      </List>
    </Drawer>
  );
}

export default Sidebar;