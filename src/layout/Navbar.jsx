import { AppBar, Toolbar, Typography } from "@mui/material";

function Navbar() {
  return (
    <AppBar position="fixed">
      <Toolbar>
        <Typography variant="h0">
          MCC Innovation Ecosystem
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
