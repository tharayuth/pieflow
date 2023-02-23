import { useState } from "react";
import ReactFlow, { ReactFlowProvider, useReactFlow } from "reactflow";

import reactLogo from "./assets/react.svg";
import "./App.css";

import Flow from "./FlowEg/Flow";

function App() {
  return (
    <ReactFlowProvider>
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", height: 20, backgroundColor: "grey" }}>
          TOP
        </div>
        <div style={{ display: "flex", height: "100%", width: "100%" }}>
          <div style={{ display: "flex", height: "100%", width: "100%" }}>
            <Flow />
          </div>
          <div style={{ backgroundColor: "grey" }}>Right</div>
        </div>
      </div>
    </ReactFlowProvider>
  );
}

export default App;
