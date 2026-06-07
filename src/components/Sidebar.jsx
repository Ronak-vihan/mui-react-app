import React from "react";
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home"; // Homepage
import ArticleIcon from "@mui/icons-material/Article"; // Pages
import GroupIcon from "@mui/icons-material/Group"; // Groups
import StorefrontIcon from "@mui/icons-material/Storefront"; // Marketplace
import PersonIcon from "@mui/icons-material/Person"; // Friends
import SettingsIcon from "@mui/icons-material/Settings"; // Settings
import AccountBoxIcon from "@mui/icons-material/AccountBox"; // Profile
import { Switch } from "@mui/material";
import DarkModeIcon from "@mui/icons-material/DarkMode";

const Sidebar = ({ mode, setMode }) => {
  return (
    <Box flex={1} p={2} sx={{ display: { xs: "none", sm: "block" } }}>
      <Box position="fixed">
        <List>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#home"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Homepage" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#pages"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <ArticleIcon />
              </ListItemIcon>
              <ListItemText primary="Pages" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#groups"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <GroupIcon />
              </ListItemIcon>
              <ListItemText primary="Groups" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#marketplace"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <StorefrontIcon />
              </ListItemIcon>
              <ListItemText primary="Marketplace" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#friends"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Friends" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#settings"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <SettingsIcon />
              </ListItemIcon>
              <ListItemText primary="Settings" />
            </ListItemButton>
          </ListItem>
          <ListItem disablePadding>
            <ListItemButton
              component="a"
              href="#profile"
              sx={{ color: "text.primary" }}
            >
              <ListItemIcon sx={{ color: "text.primary" }}>
                <AccountBoxIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton>
              <ListItemIcon sx={{ color: "text.primary" }}>
                <DarkModeIcon />
              </ListItemIcon>
              <Switch
                checked={mode === "dark"}
                onChange={() => setMode(mode === "light" ? "dark" : "light")}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Box>
  );
};

export default Sidebar;
