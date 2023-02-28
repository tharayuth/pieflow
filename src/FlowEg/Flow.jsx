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
} from "reactflow";
import "reactflow/dist/style.css";

import "../css/reactflow.css";

import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";
import { Button } from "@fluentui/react-components";

import {
  setNodes,
  getNodes,
  setEdges,
  getEdges,
  setFlowInstance,
  copyNodeToClipboard,
  pasteNodeFromClipboard,
  toggleRightPanel,
  getIsShowRightPanel,
} from "../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../utils/GlobalFuncontext";

import StateNode from "../diagram_items/state-node/StateNode";
import ActionNode from "../diagram_items/action-node/ActionNode";
import RoleNode from "../diagram_items/role-node/RoleNode";
import RoleEdge from "../diagram_items/custom-edges/RoleEdge";

const nodeTypes = { StateNode, ActionNode, RoleNode };
const edgeTypes = { RoleEdge };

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
  const edges = useSelector(getEdges);
  // const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const globalFunc = useContext(GlobalFuncontext);

  // const spacePressed = useKeyPress("Space");
  const cmdAndCPressed = useKeyPress(["Meta+c", "Strg+c"]);
  // const cmdAndVPressed = useKeyPress(["Meta+v", "Strg+v"]);
  const messageService = useRef();

  useEffect(() => {
    // if(globalFunc.fclient)
    if (globalFunc?.fclient) {
      messageService.current = globalFunc.fclient.service("messages");
      messageService.current.on("created", (message) =>
        console.log("Created a message", message)
      );
      messageService.current.create({
        text: "Message from client",
      });
    }
  }, [globalFunc]);

  // useEffect(() => {

  // }, [third])

  useEffect(() => {
    if (cmdAndCPressed) {
      dispatch(copyNodeToClipboard({}));
      dispatch(pasteNodeFromClipboard({}));
    }
  }, [cmdAndCPressed]);

  // useEffect(() => {
  //   if (cmdAndVPressed) {
  //     dispatch(pasteNodeFromClipboard({}));
  //   }
  // }, [cmdAndVPressed]);

  const onNodesChange = useCallback((changes) => {
    dispatch(setNodes({ changes }));
  }, []);

  const onEdgesChangeLocal = useCallback((changes) => {
    // onEdgesChange(changes);
    dispatch(setEdges({ changes }));
  }, []);

  const flow1 = useRef(null);
  const markedNodesID = useRef(new Set());

  useMemo(() => {
    if (flow1.current?.getEdges()) {
      console.log("getEdges1", flow1.current.getEdges());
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

      const targetNodesSelect = [];
      const edges = await Promise.all(
        allEdges.map(async (edge) => {
          if (edge.source === thisNode.id) {
            const nextNode = await flow1.current.getNode(edge.target);

            await markNextNodes(nextNode, allEdges, count + 1);
          }
        })
      );

      resolve();
    });
  };

  const selectAll = async (clickedNodeId) => {
    console.log("getNodes", flow1.current.getNodes());

    // const clickedNode = flow1.current.getNode(clickedNodeId);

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

        await markNextNodes(node, flow1.current.getEdges(), 0);
      })
    ).then(async () => {
      const markedNodesIDArray = Array.from(markedNodesID.current);

      const changes = [];

      await Promise.all(
        markedNodesIDArray.map((nodeId) => {
          changes.push({
            id: nodeId,
            type: "select",
            selected: true,
          });
        })
      ).then(() => {
        console.log(
          "changes",
          changes,
          markedNodesIDArray,
          markedNodesID.current
        );

        dispatch(setNodes({ changes }));
      });
    });
  };

  const onConnect = useCallback(
    (params) => {
      let paramsTmp = { ...params };
      const targetNode = flow1.current.getNode(params?.target);

      if (targetNode.type === "RoleNode") {
        paramsTmp = {
          ...paramsTmp,
          type: "RoleEdge",
          style: {
            strokeDasharray: 5,
            stroke: "grey",
          },
          markerEnd: { type: null },
          markerStart: {
            type: MarkerType.ArrowClosed,
            width: 20,
            height: 20,
            // color: "#FF0072",
          },
        };
      }

      dispatch(setEdges({ params: paramsTmp }));
    },

    []
  );

  const onInit = (reactFlowInstance) => {
    flow1.current = reactFlowInstance;

    flow1.current.test = () => {
      alert("his");
    };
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
        edgeTypes={edgeTypes}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={defaultEdgeOptions}
        snapToGrid={true}
        snapGrid={snapGrid}
        onInit={onInit}
      >
        <FluentProvider theme={teamsLightTheme}>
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
                <Button
                  appearance="primary"
                  size="small"
                  onClick={() => {
                    messageService.current.create({
                      text: "Message from client2",
                    });
                  }}
                >
                  Save
                </Button>
                <Button
                  appearance="primary"
                  size="small"
                  onClick={() => {
                    selectAll();
                  }}
                >
                  Sub
                </Button>
              </label>
            </div>
          </div>{" "}
          {/* <Panel position="top-right">
            <div
              // style={{ border: "1px solid blue", width: 100, height: "50%" }}
              onClick={() => {
                dispatch(toggleRightPanel());
              }}
            >
              Haha
            </div>
          </Panel> */}
        </FluentProvider>
      </ReactFlow>
    </div>
  );
}

export default Flow;
