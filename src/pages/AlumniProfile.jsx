import { useState } from "react";

import ProfilePhoto from "../components/ProfilePhoto";

import {
  Container,
  Typography,
  Grid,
  TextField,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from "@mui/material";

function AlumniProfile() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    graduationYear: "",
    degree: "",
    department: "",
    company: "",
    jobRole: "",
    experience: "",
    location: "",
    skills: "",
    linkedin: "",
    portfolio: "",
    about: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    const {
      fullName,
      graduationYear,
      degree,
      department,
      company,
      jobRole,
      experience,
      location,
      skills,
      linkedin,
      portfolio,
      about,
    } = formData;

    if (
      !fullName ||
      !graduationYear ||
      !degree ||
      !department ||
      !company ||
      !jobRole ||
      !experience ||
      !location ||
      !skills ||
      !linkedin ||
      !portfolio ||
      !about
    ) {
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
          border: "1px solid rgba(255,255,255,0.2)",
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
          Alumni Profile
        </Typography>

        <Grid container spacing={4}>
          {/* Left Side */}
          <Grid item xs={12} md={4}>
            <ProfilePhoto />
          </Grid>

          {/* Right Side */}
          <Grid item xs={12} md={8}>
          <TextField
  required
  fullWidth
  label="Full Name "
  name="fullName"
  value={formData.fullName}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Graduation Year "
  name="graduationYear"
  value={formData.graduationYear}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Degree "
  name="degree"
  value={formData.degree}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Department "
  name="department"
  value={formData.department}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Current Company "
  name="company"
  value={formData.company}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Job Role "
  name="jobRole"
  value={formData.jobRole}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Work Experience "
  name="experience"
  value={formData.experience}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Location "
  name="location"
  value={formData.location}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Skills "
  placeholder="Java, React, Cloud, Python..."
  name="skills"
  value={formData.skills}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="LinkedIn Profile "
  name="linkedin"
  value={formData.linkedin}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  label="Portfolio / Website "
  name="portfolio"
  value={formData.portfolio}
  onChange={handleChange}
  margin="normal"
/>

<TextField
  required
  fullWidth
  multiline
  rows={4}
  label="About Yourself "
  name="about"
  value={formData.about}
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
      borderRadius: 3,
      fontSize: 17,
      fontWeight: "bold",
      textTransform: "none",
      boxShadow: "0 8px 20px rgba(199,0,57,0.35)",

      "&:hover": {
        backgroundColor: "#A0002A",
        transform: "translateY(-2px)",
      },
    }}
  >
    Save Profile
  </Button>
</Box>

          </Grid>
        </Grid>

                {/* Success Dialog */}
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
              Profile Saved Successfully!
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: "gray",
              }}
            >
              Your alumni profile has been saved successfully.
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

export default AlumniProfile;