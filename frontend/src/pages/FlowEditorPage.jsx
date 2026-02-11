import { useRef } from "react";
import { ReactFlowProvider } from "reactflow";
import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";
import { G } from "../utils/GlobalFuntionContext";
import Flow from "../FlowEg/Flow";
import RightPanel from "../FlowEg/RightPanel/RightPanel";
import FeatherConn from "../FeatherConn/FeatherConn";
import "../css/reactflow.css";

export default function FlowEditorPage() {
  const g = useRef();
  g.current = { test: () => alert("test") };

  return (
    <ReactFlowProvider>
      <G.Provider value={g}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", width: "100%" }}>
          <div style={{ display: "flex", height: 20, backgroundColor: "#bdbdbd" }}>
            <FeatherConn g={g} />
          </div>
          <div style={{ display: "flex", height: "100%", width: "100%" }}>
            <div style={{ display: "flex", height: "100%", width: "100%" }}>
              <Flow />
            </div>
            <FluentProvider theme={teamsLightTheme}>
              <RightPanel />
            </FluentProvider>
          </div>
        </div>
      </G.Provider>
    </ReactFlowProvider>
  );
}
