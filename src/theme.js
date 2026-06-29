import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#10194B",
    },

    secondary: {
      main: "#C8102E",
    },

    background: {
      default: "#F5F7FA",
      paper: "#FFFFFF",
    },

    success: {
      main: "#4CAF50",
    },

    text: {
      primary: "#1B1B1B",
      secondary: "#555",
    },
  },

  typography: {
    fontFamily: "Poppins, sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 15,
  },
});

export default theme;