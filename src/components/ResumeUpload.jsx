import { Box, Button, Typography } from "@mui/material";
import { useState } from "react";

function ResumeUpload() {
  const [resume, setResume] = useState(null);

  const handleResume = (e) => {
    if (e.target.files.length > 0) {
      setResume(e.target.files[0]);
    }
  };

  return (
    <Box mt={2}>
     

      <Button variant="outlined" component="label">
        Upload Resume
        <input
          hidden
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={handleResume}
        />
      </Button>

      {resume && (
        <Typography mt={1}>
          Selected File: {resume.name}
        </Typography>
      )}
    </Box>
  );
}

export default ResumeUpload;