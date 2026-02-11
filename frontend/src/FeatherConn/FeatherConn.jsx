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
  const revisionService = client.service("revision");
  const authen = client.service("authentication");

  // Login function
  async function login() {
    try {
      // Attempt to log in with provided credentials
      await client.authentication.authenticate({
        strategy: "local",
        email: "kai@gmail.com",
        password: "12345",
      });
      console.log("login success");
      // If successful, redirect to home page or do something else
      // window.location.href = "/home";
    } catch (error) {
      // Handle error (e.g. display message to user)
      console.error(error);
    }
  }

  useEffect(() => {
    g.current = {
      ...g.current,
      fclient: client,
      login: login,
      db: { workflow: workflow(client), revision: revision(client) },
    };
  }, []);

  console.log("g.current");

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
    workflowService.on("created", (message) => {
      console.log("on create", message);
    });
    return () => {
      workflowService.off("created");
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
