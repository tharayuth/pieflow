import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactFlow, { ReactFlowProvider, useReactFlow } from "reactflow";
import { G } from "./utils/GlobalFuntionContext";

import reactLogo from "./assets/react.svg";
import "./App.css";
import "./css/reactflow.css";

import Flow from "./FlowEg/Flow";

import {
  getIsShowRightPanel,
  toggleRightPanel,
} from "./reducers/createDiagramSlice";
import RightPanel from "./FlowEg/RightPanel/RightPanel";
import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";
import FeatherConn from "./FeatherConn/FeatherConn";

function App() {
  const g = useRef();
  g.current = { test: () => alert("test") };

  return (
    <ReactFlowProvider>
      <G.Provider value={g}>
        <div
          style={{
            display: "flex",
            height: "100%",
            width: "100%",
            flexDirection: "column",
          }}
        >
          <div
            style={{ display: "flex", height: 20, backgroundColor: "#bdbdbd" }}
          >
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

export default App;
