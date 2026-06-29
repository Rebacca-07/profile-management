import { useState } from "react";

import ProfilePhoto from "../components/ProfilePhoto";

import {
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Box,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from "@mui/material";

function StartupProfile() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    startupName: "",
    founderName: "",
    email: "",
    phone: "",
    website: "",
    linkedin: "",
    domain: "",
    location: "",
    roles: "",
    skills: "",
    duration: "",
    stipend: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const values = Object.values(formData);

    if (values.some((value) => value.trim() === "")) {
      setError("Please fill all the required fields.");
      return;
    }

    setError("");
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        py: 5,
      }}
    >
      <Box
        sx={{
          backdropFilter: "blur(12px)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.20)",
          borderRadius: 5,
          p: 5,
          boxShadow: "0 10px 35px rgba(0,0,0,0.25)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          color="#1B1F5E"
          mb={4}
        >
          Startup Profile
        </Typography>

        <Grid container spacing={4}>

          <Grid item xs={12} md={4}>
            <ProfilePhoto />
          </Grid>

          <Grid item xs={12} md={8}>

           <TextField
  required
  fullWidth
  label="Startup Name "
  name="startupName"
  value={formData.startupName}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Founder Name "
  name="founderName"
  value={formData.founderName}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  type="email"
  label="Email Address "
  name="email"
  value={formData.email}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Phone Number "
  name="phone"
  value={formData.phone}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Company Website "
  name="website"
  value={formData.website}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="LinkedIn Page "
  name="linkedin"
  value={formData.linkedin}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  select
  required
  fullWidth
  label="Industry Domain "
  name="domain"
  value={formData.domain}
  onChange={handleChange}
  margin="normal"
>
  <MenuItem value="AI">Artificial Intelligence</MenuItem>
  <MenuItem value="Cloud">Cloud Computing</MenuItem>
  <MenuItem value="Cyber">Cyber Security</MenuItem>
  <MenuItem value="Web">Web Development</MenuItem>
  <MenuItem value="Mobile">Mobile Development</MenuItem>
  <MenuItem value="Medical">Medical Coding</MenuItem>
  <MenuItem value="Business">Business Intelligence</MenuItem>
</TextField>

<TextField
  required
  fullWidth
  label="Company Location "
  name="location"
  value={formData.location}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Internship Roles Offered "
  name="roles"
  value={formData.roles}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Required Skills "
  placeholder="React, Java, Cloud, Python..."
  name="skills"
  value={formData.skills}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Internship Duration "
  name="duration"
  value={formData.duration}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Stipend "
  name="stipend"
  value={formData.stipend}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  multiline
  rows={5}
  label="Company Description "
  name="description"
  value={formData.description}
  onChange={handleChange}
  margin="normal"
/>

{error && (
  <Alert
    severity="error"
    sx={{
      mt: 3,
      borderRadius: 2,
    }}
  >
    {error}
  </Alert>
)}

<Box mt={4}>
  <Button
    fullWidth
    variant="contained"
    size="large"
    onClick={handleSave}
    sx={{
      backgroundColor: "#C70039",
      py: 1.6,
      fontWeight: "bold",
      fontSize: 17,
      borderRadius: 3,
      textTransform: "none",
      boxShadow: "0 10px 25px rgba(199,0,57,0.35)",

      "&:hover": {
        backgroundColor: "#A0002A",
        transform: "translateY(-2px)",
      },
    }}
  >
    Save Startup Profile
  </Button>
</Box>

          </Grid>
        </Grid>        {/* Success Dialog */}
        <Dialog
          open={open}
          onClose={handleClose}
          PaperProps={{
            sx: {
              borderRadius: 4,
              width: 400,
              textAlign: "center",
              p: 2,
            },
          }}
        >
          <DialogTitle
            sx={{
              color: "green",
              fontWeight: "bold",
              fontSize: 30,
            }}
          >
            ✅ Success
          </DialogTitle>

          <DialogContent>
            <Typography
              variant="h6"
              fontWeight="bold"
            >
              Startup Profile Saved Successfully!
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "gray",
              }}
            >
              Your startup profile has been saved successfully.
            </Typography>
          </DialogContent>

          <DialogActions
            sx={{
              justifyContent: "center",
              pb: 2,
            }}
          >
            <Button
              variant="contained"
              onClick={handleClose}
              sx={{
                backgroundColor: "#1B1F5E",
                px: 4,
                borderRadius: 2,
                textTransform: "none",
                fontWeight: "bold",
                "&:hover": {
                  backgroundColor: "#10194B",
                },
              }}
            >
              OK
            </Button>
          </DialogActions>
        </Dialog>

      </Box>
    </Container>
  );
}

export default StartupProfile;