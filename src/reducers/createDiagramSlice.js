import { createSlice, current } from "@reduxjs/toolkit";
import { ActionNodeInit, ActionSubNodeInit, ActionInit } from "./initNode";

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
      // ActionNodeInit(crypto.randomUUID(), 400, 100),
      // ActionNodeInit(crypto.randomUUID(), 500, 200),
      // ActionSubNodeInit("xccxxc", "node-1", 433, 255),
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
  // state.flow.nodeIndex = {}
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
  createActionNode,
  actionNodeAddAction,
  actionNodeRemoveAction,
  loadFlow,
  toggleEditingAction,
} = createDiagramSlice.actions;
export default createDiagramSlice.reducer;
