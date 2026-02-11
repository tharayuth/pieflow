import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import FlowEditorPage from "./pages/FlowEditorPage";
import OrgChartPage from "./pages/OrgChartPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", height: "100%", width: "100%" }}>
        <Sidebar />
        <div style={{ flex: 1, overflow: "hidden" }}>
          <Routes>
            <Route path="/flow-editor" element={<FlowEditorPage />} />
            <Route path="/org-chart" element={<OrgChartPage />} />
            <Route path="*" element={<Navigate to="/flow-editor" replace />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
