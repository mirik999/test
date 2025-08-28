import { useEffect, useMemo, useRef } from "react";

import { Stack } from "@mui/material";

import { BryntumGantt } from "@bryntum/gantt-react";
import { ganttProps } from "@lib/bryntum/GanttProps";
import Task from "@lib/bryntum/Task";
import { useParams } from "react-router-dom";

function Wbs({ timeline }: { timeline: boolean }) {
  const params = useParams();

  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im1pcmFsaS5yYWZpeWV2Iiwic3ViIjozOTUsImlhdCI6MTc1NTA4NzA5OSwiZXhwIjoxNzU3Njc5MDk5fQ.0NLSRfAlnFALoUrQn1TlbQo5wymzSwvDOHwmmzItS-A";
  const projectId = params.projectId || 1;
  const ganttRef = useRef<BryntumGantt>(null);

  useEffect(() => {
    if (ganttRef.current) {
      if (timeline) {
        ganttRef.current.instance.subGrids.normal.collapse(true);
      } else {
        ganttRef.current.instance.subGrids.normal.expand(true);
      }
    }
  }, [timeline]);

  const project = useMemo(
    () => ({
      autoSetConstraints: true,
      taskModelClass: Task,
      autoLoad: true,
      autoSync: true,
      validateResponse: true,
      taskStore: { transformFlatData: true },
      transport: {
        load: {
          url: `https://project-api.doify.net/project/${projectId}/work-package/${projectId}/load`,
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
        sync: {
          url: `https://project-api.doify.net/project/${projectId}/work-package/${projectId}/sync`,
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      },
    }),
    [projectId, token]
  );

  return (
    <Stack height="100%" maxHeight="100%">
      <BryntumGantt {...ganttProps} ref={ganttRef} project={project} />
    </Stack>
  );
}

export default Wbs;
