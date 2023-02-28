import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactFlow, { ReactFlowProvider, useReactFlow } from "reactflow";
import { GlobalFuncontext } from "./utils/GlobalFuncontext";

import reactLogo from "./assets/react.svg";
import "./App.css";
import "./css/reactflow.css";

import Flow from "./FlowEg/Flow";

import io from "socket.io-client";
import { feathers } from "@feathersjs/feathers";
import socketio from "@feathersjs/socketio-client";

import {
  getIsShowRightPanel,
  toggleRightPanel,
} from "./reducers/createDiagramSlice";
import RightPanel from "./FlowEg/RightPanel/RightPanel";
import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";

const socket = io("https://m887gn-3030.preview.csb.app");
const fclient = feathers();

fclient.configure(socketio(socket));
const messageService = fclient.service("messages");
messageService.on("created", (message) =>
  console.log("Created a message", message)
);

// Use the messages service from the server
messageService.create({
  text: "Message from client",
});

function App() {
  const globalFunc = useRef();

  const dispatch = useDispatch();

  globalFunc.current = { test: () => alert("test"), fclient: fclient };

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
