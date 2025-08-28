import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";
import { Stack, Tab, Tabs } from "@mui/material";

import SubHeader from "@components/header/SubHeader";
import TimeLine from "@components/icons/TimeLine";
interface WbsListTabProps {
  tab: number;
  onTabChange: (_: React.SyntheticEvent, newValue: number) => void;
}

function WbsListTab({ tab, onTabChange }: WbsListTabProps) {
  return (
    <SubHeader>
      <Stack flexDirection="row" justifyContent="space-between">
        <Tabs
          value={tab}
          onChange={onTabChange}
          aria-label="Wbs-list"
          textColor="inherit"
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "text.primary",
            },
          }}
        >
          <Tab
            label="Wbs"
            icon={<AccountTreeOutlinedIcon />}
            iconPosition="start"
            id="wbs-list-0"
            aria-controls="wbs-list-0"
            color="red"
          />
          <Tab
            label="Timeline"
            icon={<TimeLine color="#757575" />}
            iconPosition="start"
            id="wbs-list-1"
            aria-controls="wbs-list-1"
            sx={{ textTransform: "none", gap: "8px" }}
          />
        </Tabs>
      </Stack>
    </SubHeader>
  );
}

export default WbsListTab;
