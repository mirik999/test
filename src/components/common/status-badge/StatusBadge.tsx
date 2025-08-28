import { Box, Stack, Typography } from "@mui/material";

// import useCommonState from '@api/state';

interface Props {
  status: any;
  size?: "small" | "normal";
}

function StatusBadge({ status, size = "normal" }: Props) {
  return (
    <Stack
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      flex={1}
      height="100%"
    >
      <Stack
        direction="row"
        alignItems="center"
        gap={1}
        width="100%"
        minHeight={28}
        bgcolor={status?.background_color}
        borderRadius={1}
        py={size === "small" ? "0" : "3px"}
        px={1}
      >
        <Box
          sx={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: status.color,
          }}
        />
        <Typography
          color={status.color}
          variant="subtitle2"
          fontSize={12}
          textTransform="capitalize"
        >
          {status.name}
        </Typography>
      </Stack>
    </Stack>
  );
}

export default StatusBadge;
