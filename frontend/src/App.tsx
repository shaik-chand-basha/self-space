import "@/config/in8";
import AppThemeProvider from "@/config/theme/theme";
import Dashboard from "@/features/Dashboard/Dashboard";
import NotFound from "@/features/Errors/NotFound";
import { store } from "@/store";
import { Finance } from "@features/Finance";
import { Provider as ReduxProvider } from "react-redux";
import { HashRouter, Navigate, Route, Routes } from "react-router";
import "./App.css";
import ProtectedLayout from "./components/ui/Layout/ProtectedLayout";
import SomethingWentWrong from "./features/Errors/SomethingWentWrong";
import Homepage from "./features/Homepage/Homepage";

function App() {
  return (
    <ReduxProvider store={store}>
        <AppThemeProvider>
          <HashRouter>
            <Routes>
              <Route path="/" element={<Homepage />} />
              <Route path="/:username" element={<ProtectedLayout />}>
                <Route index element={<Navigate to="dashboard" replace />} />
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="finance" element={<Finance />} />
                              <Route path="*" element={<NotFound />} />

              </Route>
              <Route path="/error" element={<SomethingWentWrong />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </HashRouter>
        </AppThemeProvider>
    </ReduxProvider>
  );
}

export default App;
