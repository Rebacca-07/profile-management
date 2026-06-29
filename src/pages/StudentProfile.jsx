import { useState } from "react";

import ProfilePhoto from "../components/ProfilePhoto";
import ResumeUpload from "../components/ResumeUpload";
import CertificationInput from "../components/CertificationInput";
import SkillsInput from "../components/SkillsInput";

import {
  Box,
  Button,
  Container,
  Grid,
  TextField,
  Typography,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from "@mui/material";

function StudentProfile() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    department: "",
    year: "",
    portfolio: "",
    linkedin: "",
    interests: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    if (
      !formData.fullName ||
      !formData.department ||
      !formData.year ||
      !formData.portfolio ||
      !formData.linkedin ||
      !formData.interests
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
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.2)",
          borderRadius: 5,
          p: 5,
          boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
        }}
      >
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          color="#1B1F5E"
          mb={4}
        >
          Student Profile
        </Typography>

        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <ProfilePhoto />
          </Grid>

          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              required
              label="Full Name "
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              margin="normal"
            />

            <TextField
              fullWidth
              required
              label="Department "
              name="department"
              value={formData.department}
              onChange={handleChange}
              margin="normal"
            />

            <TextField
              select
              fullWidth
              required
              label="Year "
              name="year"
              value={formData.year}
              onChange={handleChange}
              margin="normal"
            >
              <MenuItem value="1">1st Year</MenuItem>
              <MenuItem value="2">2nd Year</MenuItem>
              <MenuItem value="3">3rd Year</MenuItem>
              <MenuItem value="4">4th Year</MenuItem>
            </TextField>
          </Grid>
        </Grid>

                {/* Skills */}
        <Box mt={4}>
          <Typography
            variant="h6"
            fontWeight="bold"
            color="#1B1F5E"
            mb={2}
          >
            Skills 
          </Typography>

          <SkillsInput />
        </Box>

        {/* Resume */}
        <Box mt={4}>
          <Typography
            variant="h6"
            fontWeight="bold"
            color="#1B1F5E"
            mb={2}
          >
            Resume 
          </Typography>

          <ResumeUpload />
        </Box>

        {/* Certifications */}
        <Box mt={4}>
          <Typography
            variant="h6"
            fontWeight="bold"
            color="#1B1F5E"
            mb={2}
          >
            Certifications 
          </Typography>

          <CertificationInput />
        </Box>

        <TextField
          fullWidth
          required
          label="Portfolio Link "
          name="portfolio"
          value={formData.portfolio}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          required
          label="LinkedIn Profile "
          name="linkedin"
          value={formData.linkedin}
          onChange={handleChange}
          margin="normal"
        />

        <TextField
          fullWidth
          required
          label="Internship Interests "
          name="interests"
          value={formData.interests}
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

        <Box textAlign="center" mt={5}>
          <Button
            variant="contained"
            size="large"
            onClick={handleSave}
            sx={{
              backgroundColor: "#C8102E",
              px: 5,
              py: 1.5,
              borderRadius: 3,
              fontWeight: "bold",
              fontSize: 16,
              textTransform: "none",

              "&:hover": {
                backgroundColor: "#A0002A",
              },
            }}
          >
            Save Profile
          </Button>
        </Box>

        {/* Success Dialog */}

        <Dialog
          open={open}
          onClose={handleClose}
          PaperProps={{
            sx: {
              borderRadius: 4,
              p: 2,
              textAlign: "center",
            },
          }}
        >
          <DialogTitle
            sx={{
              color: "green",
              fontSize: 32,
              fontWeight: "bold",
            }}
          >
            ✅ Success
          </DialogTitle>

          <DialogContent>
            <Typography variant="h6">
              Profile Saved Successfully!
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
            >
              Your student profile has been saved successfully.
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

                "&:hover": {
                  backgroundColor: "#0F1748",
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

export default StudentProfile;