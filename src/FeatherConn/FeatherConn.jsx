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

const socket = io("http://localhost:3030");

function FeatherConn({ g }) {
  const [isConnected, setIsConnected] = useState(false);

  const fclient = useRef();
  let client = fclient.current;
  client = feathers();
  client.configure(socketio(socket));
  client.configure(authentication());

  const messageService = client.service("messages");
  const workflowService = client.service("workflow");
  const authen = client.service("authentication");

  g.current = {
    ...g.current,
    fclient: client,
    db: { workflow: workflow(client) },
  };

  // console.log("workflow", workflow(client));

  useEffect(() => {
    const connection = socket.connected;
    setIsConnected(connection);

    socket.on("connect", () => {
      setIsConnected(true);
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };
  }, []);

  useEffect(() => {
    console.log("isConnected", isConnected);
    if (isConnected) {
      reAuthenticate();
    }
  }, [isConnected]);

  useEffect(() => {
    const createdListener = (message) => {
      console.log("on create", message);
    };
    workflowService.on("created", createdListener);
    return () => {
      workflowService.off("created", createdListener);
    };
  }, []);

  const reAuthenticate = async () => {
    try {
      await client.authentication.reAuthenticate();
      console.log("reAuthenticate done");
    } catch (e) {
      console.error("reAuthenticate error", e);
    }
  };

  return (
    <div style={{ position: "relative", top: 0 }}>
      {isConnected ? "online" : "offline"}
    </div>
  );
}

export default FeatherConn;
