import { Link } from "react-router-dom";

import {
  Autocomplete,
  Box,
  FormControl,
  Stack,
  TextField,
} from "@mui/material";

const fakeData = [
  {
    id: 1,
    text: "package management",
  },
  {
    id: 2,
    text: "work package management",
  },
  {
    id: 3,
    text: "Jane Cooper work package",
  },
];

export default function Header() {
  return (
    <Stack
      height={100}
      bgcolor="common.white"
      borderBottom={1}
      borderColor="grey.200"
      padding="16px 24px"
      flexDirection="row"
      alignItems="center"
    >
      Header
    </Stack>
  );
}
