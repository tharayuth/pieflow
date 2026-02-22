import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactFlow, { ReactFlowProvider, useReactFlow } from "reactflow";

// import reactLogo from "./assets/react.svg";
// import "./App.css";
// import "./css/reactflow.css";

import io from "socket.io-client";
import { feathers } from "@feathersjs/feathers";
import socketio from "@feathersjs/socketio-client";
import authentication from "@feathersjs/authentication-client";

import workflow from "./workflow";
import revision from "./revision";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "";
const backendEnabled = !!BACKEND_URL;
const socket = backendEnabled ? io(BACKEND_URL) : null;

function FeatherConn({ g }) {
  const [isConnected, setIsConnected] = useState(false);

  const fclient = useRef();

  useEffect(() => {
    if (!backendEnabled) {
      g.current = { ...g.current, fclient: null, login: () => {}, db: {} };
      return;
    }

    let client = feathers();
    client.configure(socketio(socket));
    client.configure(authentication());
    fclient.current = client;

    const workflowService = client.service("workflow");

    async function login() {
      try {
        await client.authentication.authenticate({
          strategy: "local",
          email: "kai@gmail.com",
          password: "12345",
        });
        console.log("login success");
      } catch (error) {
        console.error(error);
      }
    }

    g.current = {
      ...g.current,
      fclient: client,
      login: login,
      db: { workflow: workflow(client), revision: revision(client) },
    };

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);
    setIsConnected(socket.connected);
    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);

    workflowService.on("created", (message) => {
      console.log("on create", message);
    });

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      workflowService.off("created");
    };
  }, []);

  useEffect(() => {
    if (isConnected && fclient.current) {
      fclient.current.authentication.reAuthenticate().catch((e) => {
        console.error("reAuthenticate error", e);
      });
    }
  }, [isConnected]);

  if (!backendEnabled) {
    return (
      <div style={{ display: "flex", flex: 1, top: 0, background: "#666" }}>
        offline (no backend)
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        top: 0,
        background: isConnected ? "" : "red",
      }}
    >
      {isConnected ? "online" : "offline"}
    </div>
  );
}

export default FeatherConn;
