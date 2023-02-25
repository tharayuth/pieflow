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
} from "reactflow";
import "reactflow/dist/style.css";

import {
  setNodes,
  getNodes,
  // setEdges,
  getEdges,
  setFlowInstance,
} from "../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../utils/GlobalFuncontext";

import StateNode from "../diagram_items/state-node/StateNode";
import ActionNode from "../diagram_items/action-node/ActionNode";
import RoleNode from "../diagram_items/role-node/RoleNode";

const nodeTypes = { StateNode, ActionNode, RoleNode };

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
  // type: "straight",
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

  const globalFunc = useContext(GlobalFuncontext);

  // const isCollapse = useSelector(getProductIsCollapse({ tabIdx, idx }));

  const onNodesChange = useCallback((changes) => {
    dispatch(setNodes({ changes }));
  }, []);

  const onEdgesChangeLocal = useCallback((changes) => {
    console.log("changes", changes);
    onEdgesChange(changes);
  }, []);

  const flow1 = useRef(null);
  const markedNodesID = useRef(new Set());

  useMemo(() => {
    if (flow1.current?.getEdges()) {
      console.log("getEdges1", flow1.current.getEdges());
      console.log("getEdges2", edges);
    }
  }, [edges]);

  const getSelectedNode = () => {
    const selectedNode = flow1.current.getNodes().filter((node) => {
      return node?.selected;
    });
    return selectedNode;
  };

  const markNextNodes = async (thisNode, allEdges, count) => {
    return new Promise(async (resolve, reject) => {
      if (markedNodesID.current.has(thisNode.id)) resolve();

      markedNodesID.current.add(thisNode.id);

      console.log("markNextNodes", count);
      console.log("markedNodesID", markedNodesID.current);

      const targetNodesSelect = [];
      const edges = await Promise.all(
        allEdges.map(async (edge) => {
          if (edge.source === thisNode.id) {
            // targetNodesSelect.push({
            //   id: edge.target,
            //   type: "select",
            //   selected: true,
            // });

            const nextNode = await flow1.current.getNode(edge.target);
            console.log("nextNode", nextNode);
            await markNextNodes(nextNode, allEdges, count + 1);
          }
          // selectedTargets.add(edge.target);
          // return edge.source === thisNode.id;
        })
      );

      resolve();
    });
  };

  const selectAll = async (clickedNodeId) => {
    console.log("getNodes", flow1.current.getNodes());

    // const clickedNode = flow1.current.getNode(clickedNodeId);
    console.log("clickedNodeId", clickedNodeId);
    await flow1.current.setNodes(
      applyNodeChanges(
        [
          {
            id: clickedNodeId,
            type: "select",
            selected: true,
          },
        ],
        flow1.current.getNodes()
      )
    );

    markedNodesID.current = new Set();

    const selectedNode = getSelectedNode();
    await Promise.all(
      selectedNode.map(async (node) => {
        const nodeId = node.id;
        console.log("nodeId", nodeId, node);

        await markNextNodes(node, flow1.current.getEdges(), 0);
      })
    );

    console.log("===Final markedNodesID.current", markedNodesID.current);

    const markedNodesIDArray = Array.from(markedNodesID.current);

    const changes = [];

    markedNodesIDArray.map((nodeId) => {
      changes.push({
        id: nodeId,
        type: "select",
        selected: true,
      });
    });

    console.log("changes", changes, markedNodesIDArray, markedNodesID.current);

    const tmpNewNodes = applyNodeChanges(changes, flow1.current.getNodes());

    flow1.current.setNodes(tmpNewNodes);
  };

  const onConnect = useCallback(
    (params) =>
      setEdges((eds) => {
        let paramsTmp = { ...params };
        const targetNode = flow1.current.getNode(params?.target);

        if (targetNode.type === "RoleNode") {
          paramsTmp = {
            ...paramsTmp,
            type: "straight",
            style: {
              strokeDasharray: 5,
              stroke: "grey",
            },
            markerEnd: {},
            markerStart: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
              // color: "#FF0072",
            },
          };
        }

        const t = addEdge({ ...paramsTmp }, eds);
        console.log("params", paramsTmp);
        return t;
      }),
    []
  );

  const onInit = (reactFlowInstance) => {
    flow1.current = reactFlowInstance;

    flow1.current.test = () => {
      alert("his");
    };
    // dispatch(setFlowInstance({ reactFlowInstance: reactFlowInstance }));
    // console.log("reactFlowInstance", reactFlowInstance.getEdges());
  };

  useEffect(() => {
    globalFunc.current = { ...globalFunc.current, selectAll };
  }, []);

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
        // proOptions={{ hideAttribution: true }}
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
              <button
                onClick={() => {
                  selectAll();
                  // console.log("getNodes", flow1.current.getNodes());
                  // const allEdges = flow1.current.getEdges();
                  // const getSelectedNode = () => {
                  //   const selectedNode = flow1.current
                  //     .getNodes()
                  //     .filter((node) => {
                  //       return node?.selected;
                  //     });
                  //   return selectedNode;
                  // };
                  // const getTargetEdges = () => {
                  //   const selectedNode = getSelectedNode();
                  //   console.log("selectedNode", selectedNode);
                  //   let selectedTargets = new Set();
                  //   selectedNode.map((node) => {
                  //     const nodeId = node.id;
                  //     console.log("nodeId", nodeId);
                  //     const edges = allEdges.filter((edge) => {
                  //       if (edge?.target && edge.source === nodeId)
                  //         selectedTargets.add(edge.target);
                  //       return edge.source === nodeId;
                  //     });
                  //     // selectedEdges = [...selectedEdges, ...edges];
                  //   });
                  //   console.log("All selectedTargets", selectedTargets);
                  // };
                  // console.log("getSelectedNode", getTargetEdges());
                }}
              >
                Select Child
              </button>
            </label>
          </div>
        </div>
      </ReactFlow>
    </div>
  );
}

export default Flow;
