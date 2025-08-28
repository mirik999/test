import { useLocation, useNavigate } from "react-router-dom";

import { Stack, Typography } from "@mui/material";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";

export default function Sidebar() {
  const navigate = useNavigate();
  const pathname = useLocation();

  const handleClickProject = (projectId: number) => {
    navigate(`/project/${projectId}/wbs`);
  };

  return (
    <Stack
      component="aside"
      minWidth={300}
      maxWidth={300}
      paddingRight={1}
      paddingTop={1}
    >
      <List
        sx={{
          width: "100%",
          maxWidth: 360,
          borderBottomRightRadius: 8,
          WebkitBorderTopRightRadius: 8,
        }}
        component="nav"
        aria-labelledby="nested-list-subheader"
      >
        <ListItemButton sx={{ pl: 5 }} onClick={() => handleClickProject(1)}>
          <Typography
            variant="subtitle2"
            fontWeight={400}
            color={
              pathname.pathname === `/project/${1}/wbs` ? "primary" : "inherit"
            }
          >
            Project 1
          </Typography>
        </ListItemButton>
        <ListItemButton sx={{ pl: 5 }} onClick={() => handleClickProject(2)}>
          <Typography
            variant="subtitle2"
            fontWeight={400}
            color={
              pathname.pathname === `/project/${2}/wbs` ? "primary" : "inherit"
            }
          >
            Project 1
          </Typography>
        </ListItemButton>
        <ListItemButton sx={{ pl: 5 }} onClick={() => navigate("/other-page")}>
          <Typography
            variant="subtitle2"
            fontWeight={400}
            color={pathname.pathname === `/other-page` ? "primary" : "inherit"}
          >
            Other Page
          </Typography>
        </ListItemButton>
      </List>
    </Stack>
  );
}
