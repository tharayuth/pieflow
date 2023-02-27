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

  flow: {
    // flowInstance: null,
    nodesInClipboard: [],
    nodes: [
      stateNode,
      roleNode,
      {
        id: "node-2",
        type: "ActionNode",
        position: { x: 400, y: 100 },
        data: {
          value: 123,
          title: "บันทึก",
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

    setNodes: (state, action) => {
      const { changes } = action.payload;
      // console.log("changes", changes);
      state.flow.nodes = applyNodeChanges(changes, current(state).flow.nodes);
    },
    setEdges: (state, action) => {
      const { changes, params } = action.payload;
      if (!params) {
        // console.log("changes", changes);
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

      console.log("selectedNodes", selectedNodes);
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

        console.log("pasteNodeFromClipboard", newNode);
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
      // const { nodeId } = action.payload;

      // const node = state.flow.nodes.find((n) => {
      //   return nodeId === n.id;
      // });
      // console.log("node copy", current(node));
      // state.flow.nodesInClipboard = current(node);
    },
  },
});

export const getNodes = (state) => state.createDiagram.flow.nodes;
export const getEdges = (state) => state.createDiagram.flow.edges;

export const {
  setNodes,
  setEdges,
  setFlowInstance,
  copyNodeToClipboard,
  pasteNodeFromClipboard,
} = createDiagramSlice.actions;
export default createDiagramSlice.reducer;
