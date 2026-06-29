import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

function CertificationInput() {
  const [certification, setCertification] = useState("");
  const [certifications, setCertifications] = useState([]);

  const addCertification = () => {
    if (certification.trim() !== "") {
      setCertifications([...certifications, certification]);
      setCertification("");
    }
  };

  const deleteCertification = (cert) => {
    setCertifications(
      certifications.filter((item) => item !== cert)
    );
  };

  return (
    <Box mt={3}>
      

      <Stack direction="row" spacing={2}>
        <TextField
          fullWidth
          label="Enter Certification"
          value={certification}
          onChange={(e) => setCertification(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={addCertification}
        >
          Add
        </Button>
      </Stack>

      <Stack
        direction="row"
        spacing={1}
        mt={2}
        flexWrap="wrap"
      >
        {certifications.map((cert, index) => (
          <Chip
            key={index}
            label={cert}
            onDelete={() => deleteCertification(cert)}
            color="primary"
            sx={{ mb: 1 }}
          />
        ))}
      </Stack>
    </Box>
  );
}

export default CertificationInput;