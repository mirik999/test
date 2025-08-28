import { Route, Routes } from "react-router-dom";

import PageLayout from "@components/layout/PageLayout";
import { MuiProvider } from "@lib/mui/provider";
import WbsPage from "@pages/wbs/WbsPage";
import OtherPage from "@pages/other-page";

function App() {
  return (
    <MuiProvider>
      <Routes>
        <Route path="/" element={<PageLayout />}>
          <Route path="project/:projectId/wbs" element={<WbsPage />} />
          <Route path="other-page" element={<OtherPage />} />
        </Route>
      </Routes>
    </MuiProvider>
  );
}

export default App;
