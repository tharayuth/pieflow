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

import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";
// import { Button } from "@fluentui/react-components";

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
  getFlow,
} from "../reducers/createDiagramSlice";

import StateNode from "../diagram_items/main-node/state-node/StateNode";
import ActionNode from "../diagram_items/main-node/action-node/ActionNode";
import RoleNode from "../diagram_items/main-node/role-node/RoleNode";
import RoleEdge from "../diagram_items/custom-edges/RoleEdge";
import SubNode from "../diagram_items/sub-node/SubNode";

const nodeTypes = { StateNode, ActionNode, RoleNode, SubNode };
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
  // const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  // const spacePressed = useKeyPress("Space");
  const cmdAndCPressed = useKeyPress(["Meta+c", "Strg+c"]);
  // const cmdAndVPressed = useKeyPress(["Meta+v", "Strg+v"]);
  // const messageService2 = useRef();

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

  useEffect(() => {
    console.log("Allnode", nodes);
    dispatch(createNodeIndex());
  }, []);

  // useEffect(() => {
  //   reAuthenticate();
  // }, []);

  // const reAuthenticate = async () => {
  //   console.log("reAuthenticate");
  //   console.log(
  //     "getAccessToken",
  //     await fclient.authentication.getAccessToken()
  //   );
  //   try {
  //     await fclient.authentication.reAuthenticate();

  //     console.log("reAuthenticate done");
  //   } catch (e) {
  //     console.error("reAuthenticate error", e);
  //   }
  // };
  // const login = async () => {
  //   try {
  //     // Authenticate with the local email/password strategy
  //     await fclient.authentication
  //       .authenticate({
  //         strategy: "local",
  //         email: "kai@gmail.com",
  //         password: "12345",
  //       })
  //       .then((result) => {
  //         console.log("Authenticated!", result);
  //       })
  //       .catch((error) => {
  //         console.error("Error authenticating!", error);
  //       });

  //     // Show e.g. logged in dashboard page
  //   } catch (e) {
  //     // Show login page (potentially with `e.message`)
  //     console.error("Authentication error", e);
  //   }
  // };

  // const findMessage = async () => {
  //   const findMessage = await messageService.find({ query: {} });
  //   console.log("FIND message", findMessage);
  // };

  // const getMessage = async () => {
  //   const getMessage = await messageService.get("63ff8d197b1526be0260b7c5");
  //   console.log("GET message", getMessage);
  // };

  // const removeMessage = async () => {
  //   const removeMessage = await messageService.remove(
  //     "63ff8d197b1526be0260b7c5",
  //     {}
  //   );
  //   console.log("REMOVE message", removeMessage);
  // };

  // const updateMessage = async () => {
  //   const updateMessage = await messageService.update(
  //     "63ff8d197b1526be0260b7c5",
  //     { text: "read" }
  //   );
  //   console.log("UPDATE message", updateMessage);
  // };

  // const patchMessage = async () => {
  //   const patchMessage = await messageService.patch(
  //     "63ff8d197b1526be0260b7c5",
  //     { text: "read" }
  //   );
  //   console.log("PATCH message", patchMessage);
  // };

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
      // const newNode = {
      //   id: "node-action-" + crypto.randomUUID(),
      //   type,
      //   position,
      //   data: { label: `${type} node` },
      // };

      console.log("newNode", {
        id: "node-action-" + crypto.randomUUID(),
        x: position.x,
        y: position.y,
      });

      dispatch(
        createActionNode({
          id: "node-action-" + crypto.randomUUID(),
          x: position.x,
          y: position.y,
        })
      );

      // let nodeProps = {
      //   id: "node-action-" + crypto.randomUUID(),
      //   type: "ActionNode",
      //   position,
      //   data: {
      //     // value: 123,
      //     title: "Action",
      //   },
      // };

      // await reactFlowInstance.addNodes(nodeProps);
      // setNodes((nds) => nds.concat(newNode));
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
                      login();
                    }}
                  >
                    Login
                  </Button>
                  <Button
                    appearance="primary"
                    size="small"
                    onClick={async () => {
                      // console.log("reAuthenticate");
                      // try {
                      //   await fclient.authentication.reAuthenticate();
                      //   console.log("reAuthenticate1");
                      // } catch (e) {
                      //   console.log("reAuthenticate2", e);
                      // }
                    }}
                  >
                    ReAuthen
                  </Button>
                  <Button
                    appearance="primary"
                    size="small"
                    onClick={async () => {
                      // console.log(
                      //   "getAccessToken",
                      //   await fclient.authentication.getAccessToken()
                      // );
                    }}
                  >
                    Show Token
                  </Button>
                  <Button
                    appearance="primary"
                    size="small"
                    onClick={async () => {
                      workflowService.on("created", (message) => {
                        console.log("create", message);
                      });
                    }}
                  >
                    On Create
                  </Button>
                  <Button
                    appearance="primary"
                    size="small"
                    onClick={async () => {
                      // console.log("create");
                      // const token =
                      //   await fclient.authentication.getAccessToken();
                      // console.log("token", token);
                      // await fclient.authentication.setAccessToken(token);
                      // workflowService.create({
                      //   flow,
                      // });
                      // try {
                      //   await fclient.authentication.reAuthenticate();
                      //   workflowService.create({
                      //     flow,
                      //   });
                      // } catch (e) {
                      //   console.error("reAuthenticate error", e);
                      // }
                      // workflowService
                      //   .create(
                      //     {
                      //       flow,
                      //     },
                      //     {
                      //       headers: {
                      //         Authorization: `Bearer ${token}`,
                      //       },
                      //     }
                      //   )
                      //   .then((result) => {
                      //     console.log("Workflow created!", result);
                      //   })
                      //   .catch((error) => {
                      //     console.error("Error creating workflow!", error);
                      //   });
                    }}
                  >
                    Save
                  </Button>
                  -----
                  {/* <Button
                appearance="primary"
                size="small"
                onClick={() => {
                  selectAll();
                }}
              >
                Sub
              </Button> */}
                  <div
                    style={{ border: "1px solid blue" }}
                    onDragStart={(event) => onDragStart(event, "Action")}
                    draggable
                  >
                    Action
                  </div>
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
