import { createSlice, current } from "@reduxjs/toolkit";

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

const stateNode = {
  id: "node-1",
  type: "StateNode",
  position: { x: 200, y: 100 },
  data: {
    value: 123,
    title: "กรอกแบบฟอร์ม",
    status: {
      text: "ฉบับร่าง",
      style: {
        position: "absolute",
        bottom: -30,
        border: "1px dashed gray",
        backgroundColor: "white",
        fontSize: "0.8em",
        color: "black",
        paddingLeft: 5,
        paddingRight: 5,
      },
    },
  },
};

//========= initialState =============

const initialState = {
  selectingTab: 0,
  flowState: { isShowRightPanel: true, settingItem: {} },
  flow: {
    // flowInstance: null,
    nodesInClipboard: [],
    nodeIndex: {},
    nodes: [
      stateNode,
      roleNode,
      {
        id: "node-subnode-1",
        type: "SubNode",
        position: { x: 234, y: 353 },
        data: {
          title: "บันทึก",
          parent: "node-1",
          name: "Action",
          actions: [
            {
              type: "button",
              label: "Approve",
              styleName: "action-style3",
              info: "อนุมัติ",
            },
            {
              type: "button",
              label: "Not Approve",
              info: "ไม่อนุมัติ",
              styleName: "action-style4",
              icon_name: null,
            },
          ],
          value: 123,
        },
      },
      {
        id: "node-2",
        type: "ActionNode",
        position: { x: 400, y: 100 },
        data: {
          title: "บันทึก",
          name: "Action",
          actions: [
            {
              type: "button",
              label: "Approve",
              styleName: "action-style3",
              info: "อนุมัติ",
            },
            {
              type: "button",
              label: "Not Approve",
              info: "ไม่อนุมัติ",
              styleName: "action-style4",
              icon_name: null,
            },
          ],
          value: 123,
        },
      },
      {
        id: "node-3",
        type: "StateNode",
        position: { x: 600, y: 100 },
        data: {
          value: 123,
          title: "รอหัวหน้าส่วนอนุมัติ",
          status: {
            text: "รออนุมัติ",
            style: {
              position: "absolute",
              bottom: -30,
              border: "1px solid #D58503",
              backgroundColor: "orange",
              fontSize: "0.8em",
              color: "white",
              paddingLeft: 5,
              paddingRight: 5,
            },
          },
        },
      },
      {
        id: "node-4",
        type: "ActionNode",
        position: { x: 800, y: 100 },
        data: {
          value: 123,
          title: "อนุมัติ",
        },
      },
    ],
    edges: [],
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
  // console.log("findNode", state);

  // let nodeIdx = -1;
  // const foundNode = state.flow.nodes.find((n) => {
  //   nodeIdx = nodeIdx + 1;
  //   return n?.id === nodeId;
  // });

  const nodeIdx = state.flow.nodeIndex[nodeId];
  const foundNode = state.flow.nodes[nodeIdx];

  // console.log("found", foundNode);
  return [foundNode, nodeIdx];
};

const genNodeIndex = (state) => {
  // state.flow.nodeIndex = {}
  state.flow.nodes.map((node, idx) => {
    state.flow.nodeIndex = { ...state.flow.nodeIndex, [node.id]: idx };
  });

  console.log("state.flow.nodeIndex", state.flow.nodeIndex);
};

//console.log(current(state)); //จะดูค่าใน state ต้องใช้ current(state)
export const createDiagramSlice = createSlice({
  name: "createDiagram",
  initialState,
  reducers: {
    // setCalTxt: (state, action) => {
    //   const { tabIdx, idx, calTxt } = action.payload;
    //   state.compareTabs[tabIdx].products[idx].calTxt = calTxt;
    // },

    // setFlowInstance: (state, action) => {
    //   const { reactFlowInstance } = action.payload;
    //   state.flow.flowInstance = reactFlowInstance;
    // },

    createNodeIndex: (state, action) => {
      // const { changes } = action.payload;
      genNodeIndex(state);
    },

    setNodes: (state, action) => {
      const { changes } = action.payload;

      console.log("Node CHANGE : ", changes);

      state.flow.nodes = applyNodeChanges(changes, current(state).flow.nodes);

      const select1node = getIfSelecting1Node(state);
      if (select1node) state.flowState.settingItem = select1node;

      const removeOrAdd = changes.find((chg) => {
        return chg?.type === "remove" || chg?.type === "add";
      });

      if (removeOrAdd) genNodeIndex(state);
    },

    setNodePositionByNodeId: (state, action) => {
      const { nodeId, position } = action.payload;
      const [foundNode, nodeIdx] = findNode(state, nodeId);
      state.flow.nodes[nodeIdx].position = { ...position };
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
      console.log("current isShowRightPanel", state.flowState.isShowRightPanel);
      if (action?.payload?.force) state.flowState.isShowRightPanel = true;
      else state.flowState.isShowRightPanel = !state.flowState.isShowRightPanel;
    },
    setSettingItem: (state, action) => {
      console.log("action", action);
      if (action.payload?.itemProps) {
        const node = state.flow.nodes.find((n) => {
          return n.id === action.payload?.itemProps?.id;
        });
        state.flowState.settingItem = node;

        console.log("node", node);
      } // else state.flowState.settingItem = {};
    },
    setNodeName: (state, action) => {
      const { nodeIdx, name } = action.payload;

      console.log("action.payload", action.payload);
      state.flow.nodes[nodeIdx].data.name = name;
    },
    setAction: (state, action) => {
      const { nodeIdx, actionIdx, newAction } = action.payload;

      console.log("action.payload", action.payload);
      state.flow.nodes[nodeIdx].data.actions[actionIdx] = { ...newAction };
    },
    setActionButtonStyle: (state, action) => {
      const { nodeIdx, actionIdx, styleName } = action.payload;
      state.flow.nodes[nodeIdx].data.actions[actionIdx].styleName = styleName;
    },
    setActionButtonIcon: (state, action) => {
      const { nodeIdx, actionIdx, icon_name } = action.payload;
      console.log("setActionButtonIcon", action.payload);
      state.flow.nodes[nodeIdx].data.actions[actionIdx].icon_name = icon_name;
    },
  },
});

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
    // console.log("getActionsByNodeId", nodeId, foundNode);
    return [foundNode?.data?.actions, nodeIdx, foundNode];
  };

export const getSelectByNodeID =
  ({ nodeId }) =>
  (state) =>
    state.createDiagram.flow.nodes[state.createDiagram.flow.nodeIndex[nodeId]]
      ?.selected;

export const getPositionByNodeID =
  ({ nodeId }) =>
  (state) =>
    state.createDiagram.flow.nodes[state.createDiagram.flow.nodeIndex[nodeId]]
      ?.position;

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
} = createDiagramSlice.actions;
export default createDiagramSlice.reducer;
