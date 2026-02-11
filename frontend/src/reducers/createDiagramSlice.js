import { createSlice, current } from "@reduxjs/toolkit";
import {
  ActionNodeInit,
  ActionSubNodeInit,
  ActionInit,
  StateNodeInit,
} from "./initNode";

import ReactFlow, {
  applyEdgeChanges,
  applyNodeChanges,
  addEdge,
} from "reactflow";

const roleNode = {
  id: "role-node-1",
  type: "RoleNode",
  position: { x: 300, y: 400 },
  data: {
    value: 123,
    title: "Roles",
    // status: {
    //   text: "ฉบับร่าง",
    //   style: {
    //     position: "absolute",
    //     bottom: -30,
    //     border: "1px dashed gray",
    //     backgroundColor: "white",
    //     fontSize: "0.8em",
    //     color: "black",
    //     paddingLeft: 5,
    //     paddingRight: 5,
    //   },
    // },
  },
};

//========= initialState =============

const initialState = {
  selectingTab: 0,
  flowState: { isShowRightPanel: true, settingItem: {} },
  // flow: {
  //   // flowInstance: null,
  //   nodesInClipboard: [],
  //   nodeIndex: {},
  //   nodes: [
  //     stateNode,
  //     roleNode,
  //     // ActionNodeInit(crypto.randomUUID(), 400, 100),
  //     // ActionNodeInit(crypto.randomUUID(), 500, 200),
  //     // ActionSubNodeInit("xccxxc", "node-1", 433, 255),
  //     {
  //       id: "node-3",
  //       type: "StateNode",
  //       position: { x: 600, y: 100 },
  //       data: {
  //         value: 123,
  //         title: "รอหัวหน้าส่วนอนุมัติ",
  //         status: {
  //           text: "รออนุมัติ",
  //           style: {
  //             position: "absolute",
  //             bottom: -30,
  //             border: "1px solid #D58503",
  //             backgroundColor: "orange",
  //             fontSize: "0.8em",
  //             color: "white",
  //             paddingLeft: 5,
  //             paddingRight: 5,
  //           },
  //         },
  //       },
  //     },
  //   ],
  //   edges: [],
  // },
  flow: {
    nodesInClipboard: [
      {
        id: "node-26f14213-2818-49f1-9710-ab188972c821",
        type: "StateNode",
        position: {
          x: 570,
          y: 80,
        },
        data: {
          value: 123,
          title: "ผ่านการอนุมัติ",
          status: {
            text: "ผ่าน",
            styleName: "state-style4",
          },
        },
        width: 105,
        height: 62,
        selected: true,
        positionAbsolute: {
          x: 550,
          y: 60,
        },
        dragging: false,
      },
    ],
    nodeIndex: {
      "role-node-1": 0,
      "node-3": 1,
      "node-action-6198e4e8-9e12-47fa-8692-05d204cbe27a": 1,
      "node-57bea1f5-f142-488e-b518-0e49744edac9": 2,
      "node-bb637bd6-ca73-4dfa-85a1-de33bb04c393": 2,
      "node-state-0b247d37-6539-4994-ac2c-b16ae9e2a773": 3,
      "node-26f14213-2818-49f1-9710-ab188972c821": 4,
      "node-3fd18a00-5935-40cb-8f3f-084c9baab77b": 5,
      "node-605d2082-952a-41f3-a1a1-fb7e94817d56": 6,
      "node-062777ad-f6ed-4d3d-8bee-beca69e4ce3f": 7,
      "node-a28b4941-acd1-48a3-a16b-78bb437dc5c0": 8,
      "node-9ef9a663-2967-4ba1-80a3-f28cf90529a2": 8,
      "node-486ae5aa-9a26-4f9b-9450-b5f3b5347eb4": 8,
      "node-954c65f0-d2c3-4946-985b-69f22d94059c": 9,
      "node-61612b50-2019-4504-9c8b-82d3a915bc04": 10,
      "node-db0fbb4b-cae3-45bc-8cdd-fbcb33cdccd9": 10,
      "node-9a6b3d87-4402-4be4-851c-ad07f58aaf58": 10,
    },
    nodes: [
      {
        id: "role-node-1",
        type: "RoleNode",
        position: {
          x: -290,
          y: 540,
        },
        data: {
          value: 123,
          title: "Roles",
        },
        width: 118,
        height: 164,
        selected: false,
        positionAbsolute: {
          x: -290,
          y: 540,
        },
        dragging: false,
      },
      {
        id: "subnode-1",
        type: "SubNode",
        position: {
          x: -200,
          y: 500,
        },

        data: {
          parent: "role-node-1",
          value: 123,
          title: "Roles",
        },
        width: 118,
        height: 164,
        selected: false,
        positionAbsolute: {
          x: -290,
          y: 540,
        },
        dragging: false,
      },
      {
        id: "node-action-6198e4e8-9e12-47fa-8692-05d204cbe27a",
        type: "ActionNode",
        position: {
          x: 230,
          y: 200,
        },
        data: {
          title: "Action",
          name: "Action",
          actions: [
            {
              id: "action-8a741199-c600-4d02-a2c0-e3e58f373395",
              type: "button",
              label: "ผ่าน",
              styleName: "action-style5",
              info: "Action",
              icon_name: "CheckCircleOutlined",
              editingAction: false,
            },
            {
              id: "action-98ac6052-7ab8-4506-b24e-6667f2784062",
              type: "button",
              label: "ไม่ผ่าน",
              styleName: "action-style4",
              info: "ไม่ผ่าน",
              icon_name: "CloseCircleOutlined",
              editingAction: false,
            },
            {
              id: "action-0672860d-ade4-496f-87b9-18e2fbe4bc52",
              type: "button",
              label: "ต้องให้ ผจก. อนุมัติ",
              styleName: "action-style6",
              info: "Action",
              icon_name: "CloseCircleOutlined",
              editingAction: true,
            },
          ],
        },
        width: 190,
        height: 114,
        selected: false,
        positionAbsolute: {
          x: 230,
          y: 200,
        },
        dragging: false,
      },
      {
        id: "node-bb637bd6-ca73-4dfa-85a1-de33bb04c393",
        type: "ActionNode",
        position: {
          x: 550,
          y: 220,
        },
        data: {
          title: "Action",
          name: "Action",
          actions: [
            {
              id: "action-8a741199-c600-4d02-a2c0-e3e58f373395",
              type: "button",
              label: "ให้กลับไปแก้ไข",
              styleName: "action-style6",
              info: "Action",
              icon_name: "CloseCircleOutlined",
              editingAction: true,
            },
            {
              id: "action-04ff442e-d3e8-457e-9eab-5f4d86ad31bc",
              type: "button",
              label: "ไม่ผ่าน",
              styleName: "action-style4",
              info: "Action",
              editingAction: false,
              icon_name: "CloseCircleOutlined",
            },
          ],
        },
        width: 168,
        height: 80,
        selected: false,
        positionAbsolute: {
          x: 550,
          y: 220,
        },
        dragging: false,
      },
      {
        id: "node-state-0b247d37-6539-4994-ac2c-b16ae9e2a773",
        type: "StateNode",
        position: {
          x: -340,
          y: 230,
        },
        data: {
          value: 123,
          title: "กรอกแบบฟอร์ม",
          status: {
            text: "ฉบับร่าง",
            styleName: "state-style1",
          },
        },
        width: 116,
        height: 62,
        selected: false,
        positionAbsolute: {
          x: -340,
          y: 230,
        },
        dragging: false,
      },
      {
        id: "node-26f14213-2818-49f1-9710-ab188972c821",
        type: "StateNode",
        position: {
          x: 550,
          y: 60,
        },
        data: {
          value: 123,
          title: "ผ่านการอนุมัติ",
          status: {
            text: "ผ่านการอนุมัติ",
            styleName: "state-style4",
          },
        },
        width: 105,
        height: 62,
        selected: false,
        positionAbsolute: {
          x: 550,
          y: 60,
        },
        dragging: false,
      },
      {
        id: "node-3fd18a00-5935-40cb-8f3f-084c9baab77b",
        type: "StateNode",
        position: {
          x: 810,
          y: 150,
        },
        data: {
          value: 123,
          title: "-----",
          status: {
            text: "----",
            styleName: "state-style1",
          },
        },
        width: 46,
        height: 62,
        selected: false,
        positionAbsolute: {
          x: 810,
          y: 150,
        },
        dragging: false,
      },
      {
        id: "node-605d2082-952a-41f3-a1a1-fb7e94817d56",
        type: "StateNode",
        position: {
          x: 540,
          y: 410,
        },
        data: {
          value: 123,
          title: "กรอกแบบฟอร์ม",
          status: {
            text: "state text",
            styleName: "state-style1",
          },
        },
        width: 116,
        height: 62,
        selected: false,
        positionAbsolute: {
          x: 540,
          y: 410,
        },
        dragging: false,
      },
      {
        id: "node-062777ad-f6ed-4d3d-8bee-beca69e4ce3f",
        type: "ActionNode",
        position: {
          x: -150,
          y: 240,
        },
        data: {
          title: "Action",
          name: "Action",
          actions: [
            {
              id: "action-8a741199-c600-4d02-a2c0-e3e58f373395",
              type: "button",
              label: "บันทึก",
              styleName: "action-style3",
              info: "Action",
              icon_name: "CheckCircleOutlined",
              editingAction: true,
            },
          ],
        },
        width: 115,
        height: 46,
        selected: false,
        positionAbsolute: {
          x: -150,
          y: 240,
        },
        dragging: false,
      },
      {
        id: "node-486ae5aa-9a26-4f9b-9450-b5f3b5347eb4",
        type: "StateNode",
        position: {
          x: 40,
          y: 230,
        },
        data: {
          value: 123,
          title: "รอหัวหน้าอนุมัติ",
          status: {
            text: "รออนุมัติ",
            styleName: "state-style3",
          },
        },
        width: 114,
        height: 62,
        selected: false,
        positionAbsolute: {
          x: 40,
          y: 230,
        },
        dragging: false,
      },
      {
        id: "node-954c65f0-d2c3-4946-985b-69f22d94059c",
        type: "StateNode",
        position: {
          x: 810,
          y: 340,
        },
        data: {
          value: 123,
          title: "ไม่ผ่านการอนุมัติ",
          status: {
            text: "ไม่ผ่าน",
            styleName: "state-style5",
          },
        },
        width: 120,
        height: 62,
        selected: false,
        positionAbsolute: {
          x: 810,
          y: 340,
        },
        dragging: false,
      },
    ],
    edges: [
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-action-6198e4e8-9e12-47fa-8692-05d204cbe27a",
        sourceHandle: "action-1",
        target: "node-bb637bd6-ca73-4dfa-85a1-de33bb04c393",
        targetHandle: "left",
        id: "reactflow__edge-node-action-6198e4e8-9e12-47fa-8692-05d204cbe27aaction-1-node-bb637bd6-ca73-4dfa-85a1-de33bb04c393left",
        selected: false,
      },
      {
        markerEnd: {
          type: null,
        },
        style: {
          strokeDasharray: 5,
          stroke: "grey",
        },
        source: "node-state-0b247d37-6539-4994-ac2c-b16ae9e2a773",
        sourceHandle: "bottom",
        target: "role-node-1",
        targetHandle: "top",
        type: "RoleEdge",
        markerStart: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        id: "reactflow__edge-node-state-0b247d37-6539-4994-ac2c-b16ae9e2a773bottom-role-node-1top",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-bb637bd6-ca73-4dfa-85a1-de33bb04c393",
        sourceHandle: "action-0",
        target: "node-3fd18a00-5935-40cb-8f3f-084c9baab77b",
        targetHandle: "left",
        id: "reactflow__edge-node-bb637bd6-ca73-4dfa-85a1-de33bb04c393action-0-node-3fd18a00-5935-40cb-8f3f-084c9baab77bleft",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-action-6198e4e8-9e12-47fa-8692-05d204cbe27a",
        sourceHandle: "action-0",
        target: "node-26f14213-2818-49f1-9710-ab188972c821",
        targetHandle: "left",
        id: "reactflow__edge-node-action-6198e4e8-9e12-47fa-8692-05d204cbe27aaction-0-node-26f14213-2818-49f1-9710-ab188972c821left",
        selected: false,
      },
      {
        markerEnd: {
          type: null,
        },
        style: {
          strokeDasharray: 5,
          stroke: "grey",
        },
        source: "node-062777ad-f6ed-4d3d-8bee-beca69e4ce3f",
        sourceHandle: "bottom",
        target: "role-node-1",
        targetHandle: "top",
        type: "RoleEdge",
        markerStart: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        id: "reactflow__edge-node-062777ad-f6ed-4d3d-8bee-beca69e4ce3fbottom-role-node-1top",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-state-0b247d37-6539-4994-ac2c-b16ae9e2a773",
        sourceHandle: "right",
        target: "node-062777ad-f6ed-4d3d-8bee-beca69e4ce3f",
        targetHandle: "left",
        id: "reactflow__edge-node-state-0b247d37-6539-4994-ac2c-b16ae9e2a773right-node-062777ad-f6ed-4d3d-8bee-beca69e4ce3fleft",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-062777ad-f6ed-4d3d-8bee-beca69e4ce3f",
        sourceHandle: "action-0",
        target: "node-486ae5aa-9a26-4f9b-9450-b5f3b5347eb4",
        targetHandle: "left",
        id: "reactflow__edge-node-062777ad-f6ed-4d3d-8bee-beca69e4ce3faction-0-node-486ae5aa-9a26-4f9b-9450-b5f3b5347eb4left",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-486ae5aa-9a26-4f9b-9450-b5f3b5347eb4",
        sourceHandle: "right",
        target: "node-action-6198e4e8-9e12-47fa-8692-05d204cbe27a",
        targetHandle: "left",
        id: "reactflow__edge-node-486ae5aa-9a26-4f9b-9450-b5f3b5347eb4right-node-action-6198e4e8-9e12-47fa-8692-05d204cbe27aleft",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-action-6198e4e8-9e12-47fa-8692-05d204cbe27a",
        sourceHandle: "action-2",
        target: "node-605d2082-952a-41f3-a1a1-fb7e94817d56",
        targetHandle: "left",
        id: "reactflow__edge-node-action-6198e4e8-9e12-47fa-8692-05d204cbe27aaction-2-node-605d2082-952a-41f3-a1a1-fb7e94817d56left",
        selected: false,
      },
      {
        markerEnd: {
          type: "arrowclosed",
          width: 20,
          height: 20,
        },
        style: {
          strokeWidth: 1,
        },
        source: "node-bb637bd6-ca73-4dfa-85a1-de33bb04c393",
        sourceHandle: "action-1",
        target: "node-954c65f0-d2c3-4946-985b-69f22d94059c",
        targetHandle: "left",
        id: "reactflow__edge-node-bb637bd6-ca73-4dfa-85a1-de33bb04c393action-1-node-954c65f0-d2c3-4946-985b-69f22d94059cleft",
        selected: false,
      },
    ],
  },
};

const getIfSelecting1Node = (state) => {
  const selectedNodes = state.flow.nodes.filter((n) => {
    return n?.selected;
  });
  if (selectedNodes.length == 1) return selectedNodes[0];
  else return null;
};

const findNode = (state, nodeId) => {
  // let nodeIdx = -1;
  // const foundNode = state.flow.nodes.find((n) => {
  //   nodeIdx = nodeIdx + 1;
  //   return n?.id === nodeId;
  // });

  const nodeIdx = state.flow.nodeIndex[nodeId];
  const foundNode = state.flow.nodes[nodeIdx];

  return [foundNode, nodeIdx];
};

const genNodeIndex = (state) => {
  state.flow.nodeIndex = {};
  state.flow.nodes.map((node, idx) => {
    state.flow.nodeIndex = { ...current(state).flow.nodeIndex, [node.id]: idx };
  });
};

export const createDiagramSlice = createSlice({
  name: "createDiagram",
  initialState,
  reducers: {
    loadFlow: (state, action) => {
      const { flow } = action.payload;
      state.flow = { ...flow };
    },

    createNodeIndex: (state, action) => {
      genNodeIndex(state);
    },

    setNodes: (state, action) => {
      const { changes } = action.payload;

      state.flow.nodes = applyNodeChanges(changes, current(state).flow.nodes);

      const select1node = getIfSelecting1Node(state);
      if (select1node) state.flowState.settingItem = select1node;

      const removeOrAdd = changes.find((chg) => {
        return chg?.type === "remove" || chg?.type === "add";
      });

      if (removeOrAdd) genNodeIndex(state);
    },

    setNodeDataByIdx: (state, action) => {
      const { nodeIdx, data } = action.payload;
      state.flow.nodes[nodeIdx].data = { ...data };
    },

    setNodePositionByNodeId: (state, action) => {
      const { nodeId, position } = action.payload;
      if (position) {
        const [foundNode, nodeIdx] = findNode(state, nodeId);
        state.flow.nodes[nodeIdx].position = { ...position };
      }
    },
    setEdges: (state, action) => {
      const { changes, params } = action.payload;
      if (!params) {
        const current_edges = current(state).flow.edges;

        state.flow.edges = applyNodeChanges(
          changes,
          current_edges.map((edge) => {
            // if(edge.id === changes.)
            return edge;
          })
        );
      } else state.flow.edges = addEdge(params, current(state).flow.edges);
    },
    copyNodeToClipboard: (state, action) => {
      const selectedNodes = current(state.flow.nodes).filter((n) => {
        return n?.selected;
      });

      state.flow.nodesInClipboard = selectedNodes;
    },
    pasteNodeFromClipboard: (state, action) => {
      if (current(state.flow.nodesInClipboard).length > 0) {
        let currentNodes = [...current(state.flow.nodes)];
        currentNodes = currentNodes.map((nodeData) => {
          return { ...nodeData, selected: false };
        });

        const newNode = current(state.flow.nodesInClipboard).map((nodeData) => {
          return {
            ...nodeData,
            id: "node-" + crypto.randomUUID(),
            position: {
              x: nodeData.position.x + 20,
              y: nodeData.position.y + 20,
            },
          };
        });

        state.flow.nodes = [...currentNodes, ...newNode];

        state.flow.nodesInClipboard = current(state.flow.nodesInClipboard).map(
          (nodeData) => {
            return {
              ...nodeData,
              position: {
                x: nodeData.position.x + 20,
                y: nodeData.position.y + 20,
              },
            };
          }
        );
      }
      genNodeIndex(state);
    },
    toggleRightPanel: (state, action) => {
      if (action?.payload?.force) state.flowState.isShowRightPanel = true;
      else state.flowState.isShowRightPanel = !state.flowState.isShowRightPanel;
    },
    setSettingItem: (state, action) => {
      if (action.payload?.itemProps) {
        const node = state.flow.nodes.find((n) => {
          return n.id === action.payload?.itemProps?.id;
        });
        state.flowState.settingItem = node;
      } // else state.flowState.settingItem = {};
    },
    setNodeName: (state, action) => {
      const { nodeIdx, name } = action.payload;

      state.flow.nodes[nodeIdx].data.name = name;
    },
    setAction: (state, action) => {
      const { nodeIdx, actionIdx, newAction } = action.payload;

      state.flow.nodes[nodeIdx].data.actions[actionIdx] = { ...newAction };
    },
    setActionButtonStyle: (state, action) => {
      const { nodeIdx, actionIdx, styleName } = action.payload;
      state.flow.nodes[nodeIdx].data.actions[actionIdx].styleName = styleName;
    },
    setActionButtonIcon: (state, action) => {
      const { nodeIdx, actionIdx, icon_name } = action.payload;

      state.flow.nodes[nodeIdx].data.actions[actionIdx].icon_name = icon_name;
    },
    createActionNode: (state, action) => {
      const { id, x, y } = action.payload;

      state.flow.nodes = [
        ...current(state).flow.nodes,
        ActionNodeInit(id, x, y),
      ];
      genNodeIndex(state);

      // state.flow.nodes = [
      //   ...current(state).flow.nodes,
      //   ActionSubNodeInit("node-action-" + crypto.randomUUID(), id, x, y - 20),
      // ];

      // genNodeIndex(state);
    },
    createActionSubNode: (state, action) => {
      const { nodeIdx, actionIdx, icon_name } = action.payload;
      state.flow.nodes[nodeIdx].data.actions[actionIdx].icon_name = icon_name;
      genNodeIndex(state);
    },
    actionNodeAddAction: (state, action) => {
      let { nodeIdx } = action.payload;

      const currentActions = current(state).flow.nodes[nodeIdx].data.actions;

      state.flow.nodes[nodeIdx].data.actions = [
        ...currentActions,
        ActionInit("action-" + crypto.randomUUID()),
      ];
    },

    actionNodeRemoveAction: (state, action) => {
      let { nodeIdx, actionIdx } = action.payload;

      let currentActions = [...current(state).flow.nodes[nodeIdx].data.actions];
      currentActions.splice(actionIdx, 1);

      state.flow.nodes[nodeIdx].data.actions = [...currentActions];
    },

    toggleEditingAction: (state, action) => {
      let { nodeIdx, id, actionIdx } = action.payload;

      if (id) [, nodeIdx] = findNode(state, id);

      console.log("nodeIdx", nodeIdx);

      let currentActions = current(state).flow.nodes[nodeIdx].data.actions.map(
        (action, idx) => {
          if (actionIdx !== idx) return { ...action, editingAction: false };
          else
            return {
              ...action,
              editingAction: action?.editingAction ? false : true,
            };
        }
      );

      state.flow.nodes[nodeIdx].data.actions = [...currentActions];
    },
    createStateNode: (state, action) => {
      const { id, x, y } = action.payload;

      state.flow.nodes = [
        ...current(state).flow.nodes,
        StateNodeInit(id, x, y),
      ];
      genNodeIndex(state);

      // state.flow.nodes = [
      //   ...current(state).flow.nodes,
      //   ActionSubNodeInit("node-action-" + crypto.randomUUID(), id, x, y - 20),
      // ];

      // genNodeIndex(state);
    },
  },
});

export const getFlow = (state) => state.createDiagram.flow;
export const getNodes = (state) => state.createDiagram.flow.nodes;
export const getEdges = (state) => state.createDiagram.flow.edges;
export const getSettingItem = (state) =>
  state.createDiagram.flowState.settingItem;
export const getIsShowRightPanel = (state) =>
  state.createDiagram.flowState.isShowRightPanel;

export const getActionsByNodeId =
  ({ nodeId }) =>
  (state) => {
    const [foundNode, nodeIdx] = findNode(state.createDiagram, nodeId);

    return [foundNode?.data?.actions, nodeIdx, foundNode];
  };

export const getStateNodeByNodeId =
  ({ nodeId }) =>
  (state) => {
    const [foundNode, nodeIdx] = findNode(state.createDiagram, nodeId);
    return [nodeIdx, foundNode];
  };

export const getSelectByNodeID =
  ({ nodeId }) =>
  (state) =>
    state.createDiagram.flow.nodes[state.createDiagram.flow.nodeIndex[nodeId]]
      ?.selected;

export const getPositionByNodeID =
  ({ nodeId }) =>
  (state) => {
    console.log(
      "getPositionByNodeID",
      nodeId,
      state.createDiagram.flow.nodeIndex,
      state.createDiagram.flow.nodes[state.createDiagram.flow.nodeIndex[nodeId]]
        ?.position
    );
    return state.createDiagram.flow.nodes[
      state.createDiagram.flow.nodeIndex[nodeId]
    ]?.position;
  };

export const {
  setNodes,
  setEdges,
  setFlowInstance,
  copyNodeToClipboard,
  pasteNodeFromClipboard,
  toggleRightPanel,
  setSettingItem,
  setAction,
  setActionButtonStyle,
  setActionButtonIcon,
  setNodeName,
  createNodeIndex,
  setNodePositionByNodeId,
  createActionNode,
  createStateNode,
  actionNodeAddAction,
  actionNodeRemoveAction,
  loadFlow,
  toggleEditingAction,
  setNodeDataByIdx,
} = createDiagramSlice.actions;
export default createDiagramSlice.reducer;
