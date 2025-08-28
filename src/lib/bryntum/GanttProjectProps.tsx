import { BryntumGanttProjectModelProps } from "@bryntum/gantt-react";

import Task from "./Task";

// not needed for now
export const useGetGanttProjectProps = () => {
  const currentProjectId = 1;
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im1pcmFsaS5yYWZpeWV2Iiwic3ViIjozOTUsImlhdCI6MTc1NTA4NzA5OSwiZXhwIjoxNzU3Njc5MDk5fQ.0NLSRfAlnFALoUrQn1TlbQo5wymzSwvDOHwmmzItS-A";

  return {
    autoSetConstraints: true,
    taskModelClass: Task,
    validateResponse: true,

    // Add project ID to your URLs
    loadUrl: `https://project-api.doify.net/project/${currentProjectId}/work-package/${currentProjectId}/load`,
    syncUrl: `https://project-api.doify.net/project/${currentProjectId}/work-package/${currentProjectId}/sync`,
    autoLoad: true,
    autoSync: true,

    taskStore: {
      transformFlatData: true,
    },

    transport: {
      load: {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
      sync: {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      },
    },

    stm: {
      autoRecord: true,
    },
  } as BryntumGanttProjectModelProps;
};
