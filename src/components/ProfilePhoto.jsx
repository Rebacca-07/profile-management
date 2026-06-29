import { Avatar, Box, Button } from "@mui/material";
import { useState } from "react";

function ProfilePhoto() {
  const [image, setImage] = useState(null);

  const handleImage = (e) => {
    if (e.target.files.length > 0) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <Box textAlign="center" mb={3}>
      <Avatar
        src={image}
        sx={{
          width: 120,
          height: 120,
          margin: "auto",
        }}
      />

      <Button
        variant="contained"
        component="label"
        sx={{ mt: 2 }}
      >
        Upload Photo

        <input
          hidden
          type="file"
          accept="image/*"
          onChange={handleImage}
        />
      </Button>
    </Box>
  );
}

export default ProfilePhoto;