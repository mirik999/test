interface TabPanelProps {
  children?: React.ReactNode;
  id: string;
  index: number;
  value: number;
}

export default function TabPanel({
  children,
  value,
  index,
  id,
  ...other
}: TabPanelProps) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={id}
      aria-labelledby={id}
      style={{
        height: "100%",
        // maxHeight: `calc(100% - ${HEADER_HEIGHT}px + ${CONTENT_PADDING}px)` // NEED TEST
      }}
      {...other}
    >
      {value === index && children}
    </div>
  );
}
