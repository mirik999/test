import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";

import { Stack } from "@mui/material";

import WbsListTab from "@components/wbs/WbsListTab";
import TabPanel from "@lib/mui/components/TabPanel";

import "@bryntum/gantt/gantt.material.css";
import "@lib/bryntum/override.scss";

import Wbs from "./wbs/Wbs";

export default function WbsPage() {
  const [tab, setTab] = useState(0);

  function onTabChange(_: React.SyntheticEvent, newValue: number) {
    setTab(newValue);
  }

  return (
    <Stack bgcolor="grey.50" flex={1} height="100%">
      <WbsListTab tab={tab} onTabChange={onTabChange} />
      <Stack>
        <TabPanel value={tab} index={0} id="wbs-list-0"></TabPanel>
        <TabPanel value={tab} index={1} id="wbs-list-1"></TabPanel>
      </Stack>
      <Stack padding={`16px`} height="100%" overflow="auto">
        <ErrorBoundary fallback={<div>Something went wrong</div>}>
          <Wbs timeline={tab === 0} />
        </ErrorBoundary>
      </Stack>
    </Stack>
  );
}
