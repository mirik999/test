import { ThemeProvider } from "@mui/material";
import CssBaseline from "@mui/material/CssBaseline";

import { lightTheme } from "./theme";

export const MuiProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
