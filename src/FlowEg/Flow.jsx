import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef } from "react";

import { useDispatch, useSelector } from "react-redux";
import ReactFlow, {
  Controls,
  Background,
  applyEdgeChanges,
  applyNodeChanges,
  addEdge,
  MarkerType,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

import {
  setNodes,
  getNodes,
  // setEdges,
  getEdges,
  setFlowInstance,
} from "../reducers/createDiagramSlice";

import StateNode from "../diagram_items/state-node/StateNode";
import ActionNode from "../diagram_items/action-node/ActionNode";

const nodeTypes = { StateNode, ActionNode };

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
    // color: "#FF0072",
  },
  style: {
    strokeWidth: 1,
    // stroke: "#FF0072",
  },
};

const snapGrid = [10, 10];

function Flow() {
  const dispatch = useDispatch();
  const nodes = useSelector(getNodes);
  // const edges = useSelector(getEdges);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  // const isCollapse = useSelector(getProductIsCollapse({ tabIdx, idx }));

  const onNodesChange = useCallback((changes) => {
    dispatch(setNodes({ changes }));
  }, []);

  const onEdgesChangeLocal = useCallback((changes) => {
    console.log("changes", changes);
    onEdgesChange(changes);
  }, []);

  const flow1 = useRef(null);

  useMemo(() => {
    if (flow1.current?.getEdges()) {
      console.log("getEdges1", flow1.current.getEdges());
      console.log("getEdges2", edges);
    }
  }, [edges]);

  // const onEdgesChange = useCallback(
  //   (changes) => dispatch(setEdges({ changes })),
  //   []
  // );

  // const onConnect = useCallback((params) => dispatch(setEdges({ params })), []);

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) => {
        const t = addEdge({ ...params, animated: false }, eds);
        console.log(t);
        return t;
      }),
    []
  );

  const onInit = (reactFlowInstance) => {
    flow1.current = reactFlowInstance;
    // dispatch(setFlowInstance({ reactFlowInstance: reactFlowInstance }));
    // console.log("reactFlowInstance", reactFlowInstance.getEdges());
  };
  return (
    <div style={{ height: "100%", width: "100%" }}>
      <ReactFlow
        // fitView
        nodes={nodes}
        edges={edges}
        onEdgesChange={onEdgesChangeLocal}
        onNodesChange={onNodesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={defaultEdgeOptions}
        snapToGrid={true}
        snapGrid={snapGrid}
        onInit={onInit}
      >
        <Background />
        <Controls />
        <div style={{ position: "absolute", left: 10, top: 10, zIndex: 4 }}>
          <div>
            <label htmlFor="ishidden">
              isHidden
              <input
                id="ishidden"
                type="checkbox"
                // checked={hidden}
                // onChange={(event) => setHidden(event.target.checked)}
                className="react-flow__ishidden"
              />
              <button
                onClick={() => {
                  console.log("getEdges1", flow1.current.getEdges());
                }}
              >
                getEdges
              </button>
              <button
                onClick={() => {
                  console.log("getNodes", flow1.current.getNodes());
                }}
              >
                getNodes
              </button>
            </label>
          </div>
        </div>
      </ReactFlow>
    </div>
  );
}

export default Flow;
