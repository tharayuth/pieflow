import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactFlow, { ReactFlowProvider, useReactFlow } from "reactflow";
import { GlobalFuncontext } from "./utils/GlobalFuncontext";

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

function App() {
  const globalFunc = useRef();

  const dispatch = useDispatch();

  globalFunc.current = { test: () => alert("test") };

  return (
    <ReactFlowProvider>
      <GlobalFuncontext.Provider value={globalFunc}>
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
            TOP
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
      </GlobalFuncontext.Provider>
    </ReactFlowProvider>
  );
}

export default App;
