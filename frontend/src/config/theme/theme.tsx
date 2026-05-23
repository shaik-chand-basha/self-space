import { ThemeProvider } from "@emotion/react";
import { createTheme, CssBaseline } from "@mui/material";
import type { PropsWithChildren } from "react";
import palette from "./pallete";

const theme = createTheme({
  cssVariables: true,
  palette: { 
    mode: "light",
    ...palette,
   },
});

const AppThemeProvider: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default AppThemeProvider;
