import { Stack, StackProps } from "@mui/material";

export default function SubHeader(props: StackProps) {
  return (
    <Stack height={50} bgcolor="common.white" paddingLeft={"24px"} {...props} />
  );
}
