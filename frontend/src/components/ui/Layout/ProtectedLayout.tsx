import { Box } from "@mui/material";
import { useOutlet } from "react-router";
import Header from "../Drawer/Header";
import LeftDrawer from "../Drawer/LeftDrawer";

const ProtectedLayout: React.FC = () => {
  const outlet = useOutlet();
  return (
    <Box sx={{ display: "flex" }}>
      <LeftDrawer />
      <Box component="main" sx={{ flexGrow: 1, paddingLeft: 1 }}>
        <Header />

        {outlet}
      </Box>
    </Box>
  );
};

export default ProtectedLayout;
