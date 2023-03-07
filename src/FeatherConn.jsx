import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import ReactFlow, { ReactFlowProvider, useReactFlow } from "reactflow";

import reactLogo from "./assets/react.svg";
import "./App.css";
import "./css/reactflow.css";

import io from "socket.io-client";
import { feathers } from "@feathersjs/feathers";
import socketio from "@feathersjs/socketio-client";
import authentication from "@feathersjs/authentication-client";

const socket = io("http://localhost:3030");
// const fclient = feathers();
// fclient.configure(socketio(socket));
// fclient.configure(authentication());

// const messageService = fclient.service("messages");
// const workflowService = fclient.service("workflow");
// const authen = fclient.service("authentication");

function FeatherConn({ g }) {
  const [isConnected, setIsConnected] = useState(false);

  const fclient = useRef();
  fclient.current = feathers();
  fclient.current.configure(socketio(socket));
  fclient.current.configure(authentication());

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
    if (isConnected) reAuthenticate();
  }, [isConnected]);

  const reAuthenticate = async () => {
    try {
      await fclient.current.authentication.reAuthenticate();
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
