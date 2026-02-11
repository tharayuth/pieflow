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

import { Button, Space, Input, Collapse, Popover } from "antd";

import { G } from "../utils/GlobalFuntionContext";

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
  createNodeIndex,
  createActionNode,
  createStateNode,
  getFlow,
  loadFlow,
} from "../reducers/createDiagramSlice";

import NoteNode from "../diagram_items/main-node/note-node/NoteNode";
import StateNode from "../diagram_items/main-node/state-node/StateNode";
import ActionNode from "../diagram_items/main-node/action-node/ActionNode";
import RoleNode from "../diagram_items/main-node/role-node/RoleNode";
import RoleEdge from "../diagram_items/custom-edges/RoleEdge";
import SubNode from "../diagram_items/sub-node/SubNode";
import NodeDragDrop from "./NodeDragDrop";

const nodeTypes = { StateNode, ActionNode, RoleNode, SubNode, NoteNode };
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
  const flow = useSelector(getFlow);

  // const [createdId, setCreatedId] = useState();
  // const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  // const spacePressed = useKeyPress("Space");
  const cmdAndCPressed = useKeyPress(["Meta+c", "Strg+c"]);

  const g = useContext(G);

  useEffect(() => {
    if (cmdAndCPressed) {
      dispatch(copyNodeToClipboard({}));
      dispatch(pasteNodeFromClipboard({}));
    }
  }, [cmdAndCPressed]);

  useEffect(() => {
    console.log("Allnode", nodes);
    dispatch(createNodeIndex());
  }, []);

  const onNodesChange = useCallback((changes) => {
    console.log("changes", changes);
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
    setReactFlowInstance(reactFlowInstance);
    flow1.current = reactFlowInstance;
  };

  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    async (event) => {
      event.preventDefault();

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData("application/reactflow");

      // check if the dropped element is valid
      if (typeof type === "undefined" || !type) {
        return;
      }

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      console.log("newNode", {
        id: "node-action-" + crypto.randomUUID(),
        x: position.x,
        y: position.y,
      });

      switch (type) {
        case "Action":
          dispatch(
            createActionNode({
              id: "node-action-" + crypto.randomUUID(),
              x: position.x,
              y: position.y,
            })
          );
          break;
        case "State":
          dispatch(
            createStateNode({
              id: "node-state-" + crypto.randomUUID(),
              x: position.x,
              y: position.y,
            })
          );
          break;
      }
    },
    [reactFlowInstance]
  );

  return (
    <div style={{ height: "100%", width: "100%", userSelect: "none" }}>
      <div className="dndflow">
        <ReactFlowProvider>
          <div className="reactflow-wrapper" ref={reactFlowWrapper}>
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
              onDrop={onDrop}
              onDragOver={onDragOver}
            >
              {/* <FluentProvider theme={teamsLightTheme}> */}
              <Background />
              <Controls />
              <Panel position="top-left">
                <div style={{ display: "flex", alignItems: "center" }}>
                  {/* isHidden
              <input
                id="ishidden"
                type="checkbox"
                // checked={hidden}
                // onChange={(event) => setHidden(event.target.checked)}
                className="react-flow__ishidden"
              /> */}
                  <button onClick={() => {}}>getEdges</button>
                  <button onClick={() => {}}>getNodes</button>{" "}
                  <Button
                    appearance="primary"
                    size="small"
                    onClick={() => {
                      console.log("login");
                      g.current.login();
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    appearance="primary"
                    size="small"
                    style={{ marginLeft: 5 }}
                    onClick={async () => {
                      console.log(
                        "Load",
                        localStorage.getItem("save_fixed_id")
                      );
                      const loadData = await g.current.db.revision.getLatest(
                        localStorage.getItem("save_fixed_id")
                      );
                      console.log(loadData);

                      dispatch(loadFlow({ flow: loadData.data[0].flow }));
                      console.log("loadData  done");
                    }}
                  >
                    Load Last
                  </Button>
                  <Button
                    style={{ marginLeft: 5 }}
                    appearance="primary"
                    size="small"
                    onClick={async () => {
                      try {
                        console.log("flow.js create");
                        const cid = await g.current.db.workflow.create({
                          flow,
                        });

                        localStorage.setItem("save_fixed_id", cid._id);
                        // console.log("cid", cid._id);
                        // setCreatedId(cid._id);

                        console.log(
                          await g.current.db.workflow.create({
                            flow,
                          })
                        );

                        console.log("workflow create done");
                      } catch (e) {
                        console.error("workflow create error", e);
                      }
                    }}
                  >
                    Create
                  </Button>
                  <Button
                    style={{ marginLeft: 5 }}
                    appearance="primary"
                    size="small"
                    onClick={async () => {
                      try {
                        const updatedId = await g.current.db.workflow.update(
                          localStorage.getItem("save_fixed_id"),
                          {
                            flow,
                          }
                        )?._id;

                        console.log("workflow update done");
                      } catch (e) {
                        console.error("workflow update error", e);
                      }
                    }}
                  >
                    Update
                  </Button>
                  {/* <Button
                appearance="primary"
                size="small"
                onClick={() => {
                  selectAll();
                }}
              >
                Sub
              </Button> */}
                  <NodeDragDrop onDragStart={onDragStart} />
                </div>
              </Panel>
              <div
                style={{ position: "absolute", left: 10, top: 10, zIndex: 4 }}
              ></div>{" "}
              {/* </FluentProvider> */}
            </ReactFlow>
          </div>
        </ReactFlowProvider>
      </div>
    </div>
  );
}

export default Flow;
