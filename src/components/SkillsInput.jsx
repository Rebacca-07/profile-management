import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Stack,
  TextField,
} from "@mui/material";

function SkillsInput() {
  const [skill, setSkill] = useState("");
  const [skills, setSkills] = useState([]);

  const addSkill = () => {
    if (skill.trim() !== "") {
      setSkills([...skills, skill]);
      setSkill("");
    }
  };

  const deleteSkill = (item) => {
    setSkills(skills.filter((s) => s !== item));
  };

  return (
    <Box mt={3}>
      

      <Stack direction="row" spacing={2}>
        <TextField
          fullWidth
          label="Enter Skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />

        <Button
          variant="contained"
          onClick={addSkill}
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
        {skills.map((item, index) => (
          <Chip
            key={index}
            label={item}
            color="success"
            onDelete={() => deleteSkill(item)}
            sx={{ mb: 1 }}
          />
        ))}
      </Stack>
    </Box>
  );
}

export default SkillsInput;