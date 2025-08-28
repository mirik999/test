import { Outlet } from "react-router-dom";

import { Stack } from "@mui/material";

import Header from "@components/header/Header";
import Sidebar from "@components/sidebar/Sidebar";

export default function PageLayout() {
  return (
    <Stack height="100vh">
      <Header />
      <Stack
        direction="row"
        flexGrow={1}
        height="100%"
        maxHeight={`calc(100% - ${100}px)`}
      >
        <Sidebar />
        <Stack flexGrow={1} height="100%">
          <Stack
            component="main"
            flexGrow={1}
            maxWidth={window.innerWidth - 300}
            height="100%"
          >
            <Outlet />
          </Stack>
        </Stack>
      </Stack>
    </Stack>
  );
}
