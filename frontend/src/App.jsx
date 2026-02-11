import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
  Outlet,
} from "react-router-dom";
import Sidebar from "./components/Sidebar/Sidebar";
import FlowEditorPage from "./pages/FlowEditorPage";
import OrgChartPage from "./pages/OrgChartPage";
import StaffPage from "./pages/StaffPage";
import FormsPage from "./pages/FormsPage";
import FormBuilderPage from "./pages/FormBuilderPage";
import "./App.css";

function Layout() {
  return (
    <div style={{ display: "flex", height: "100%", width: "100%" }}>
      <Sidebar />
      <div style={{ flex: 1, overflow: "hidden" }}>
        <Outlet />
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/flow-editor", element: <FlowEditorPage /> },
      { path: "/org-chart", element: <OrgChartPage /> },
      { path: "/staff", element: <StaffPage /> },
      { path: "/forms", element: <FormsPage /> },
      { path: "/forms/:id", element: <FormBuilderPage /> },
      { path: "*", element: <Navigate to="/flow-editor" replace /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
