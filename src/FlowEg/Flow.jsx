import { useEffect } from "react";
import { useState, useCallback } from "react";

import { useDispatch, useSelector } from "react-redux";
import ReactFlow, {
  Controls,
  Background,
  applyEdgeChanges,
  applyNodeChanges,
  addEdge,
  MarkerType,
} from "reactflow";
import "reactflow/dist/style.css";

import {
  setNodes,
  getNodes,
  setEdges,
  getEdges,
} from "../reducers/createDiagramSlice";

import "../diagram_items/StateNode/state-node.css";
import StateNode from "../diagram_items/StateNode/StateNode";

const nodeTypes = { stateNode: StateNode };

const initialEdges = [
  //   { id: "1-2", source: "1", target: "2", label: "to the", type: "step" },
];

const initialNodes = [
  // {
  //   id: "1",
  //   position: { x: 0, y: 0 },
  //   data: {
  //     label:
  //       "Hello Hello Hello Hello Hello Hello Hello Hello Hello Hello Hello ",
  //   },
  //   type: "input",
  // },
  // {
  //   id: "2",
  //   position: { x: 100, y: 100 },
  //   data: { label: "World" },
  // },
  // {
  //   id: "node-1",
  //   type: "textUpdater",
  //   position: { x: 50, y: 50 },
  //   data: { value: 123 },
  // },
];

const defaultEdgeOptions = {
  // style: { strokeWidth: 3, stroke: "black" },
  // type: "floating",
  markerEnd: {
    type: MarkerType.ArrowClosed,
    width: 20,
    height: 20,
    color: "#FF0072",
  },
  style: {
    strokeWidth: 1,
    stroke: "#FF0072",
  },
};

function Flow() {
  const dispatch = useDispatch();
  const nodes = useSelector(getNodes);
  const edges = useSelector(getEdges);
  // const isCollapse = useSelector(getProductIsCollapse({ tabIdx, idx }));

  const onNodesChange = useCallback((changes) => {
    dispatch(setNodes({ changes }));
  }, []);
  const onEdgesChange = useCallback(
    (changes) => dispatch(setEdges({ changes })),
    []
  );

  const onConnect = useCallback((params) => dispatch(setEdges({ params })), []);

  // useEffect(() => {
  //   const upNode = [
  //     {
  //       id: "node-1",
  //       type: "stateNode",
  //       position: { x: 200, y: 100 },
  //       data: { value: 123, title: "Node 1" },
  //     },
  //     {
  //       id: "node-2",
  //       type: "stateNode",
  //       position: { x: 300, y: 300 },
  //       data: { value: 123, title: "Node 2" },
  //     },
  //   ];
  //   setNodes(upNode);
  // }, []);

  return (
    <div style={{ height: "100%", width: "100%" }}>
      <ReactFlow
        // fitView
        nodes={nodes}
        edges={edges}
        onEdgesChange={onEdgesChange}
        onNodesChange={onNodesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={defaultEdgeOptions}
      >
        <Background />
        <Controls />
      </ReactFlow>
    </div>
  );
}

export default Flow;
