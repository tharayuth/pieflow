import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { useDispatch, useSelector } from "react-redux";
import ReactFlow, {
  Controls,
  Background,
  applyEdgeChanges,
  applyNodeChanges,
  addEdge,
  MarkerType,
  useEdgesState,
  useKeyPress,
  Panel,
  ReactFlowProvider,
} from "reactflow";
import "reactflow/dist/style.css";

import "../css/reactflow.css";
import "../css/node-drag-drop.css";

import { Button, Space, Input, Collapse, Popover } from "antd";

import { G } from "../utils/GlobalFuntionContext";

function NodeDragDrop({ onDragStart }) {
  return (
    <div style={{ display: "flex" }}>
      <div
        className="ndd-all"
        onDragStart={(event) => onDragStart(event, "Action")}
        draggable
      >
        Action
      </div>
      <div
        className="ndd-all"
        onDragStart={(event) => onDragStart(event, "State")}
        draggable
      >
        State
      </div>
    </div>
  );
}

export default NodeDragDrop;
