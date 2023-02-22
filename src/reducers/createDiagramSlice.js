import { createSlice, current } from "@reduxjs/toolkit";

import ReactFlow, {
  applyEdgeChanges,
  applyNodeChanges,
  addEdge,
} from "reactflow";

const stateNode = {
  id: "node-1",
  type: "stateNode",
  position: { x: 200, y: 100 },
  data: { value: 123, title: "Node 1" },
};

//========= initialState =============

const initialState = {
  selectingTab: 0,
  nodes: [
    stateNode,
    {
      id: "node-2",
      type: "stateNode",
      position: { x: 300, y: 300 },
      data: { value: 123, title: "Node 2" },
    },
  ],
  edges: [],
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
    setNodes: (state, action) => {
      const { changes } = action.payload;
      state.nodes = applyNodeChanges(changes, current(state).nodes);
    },
    setEdges: (state, action) => {
      const { changes, params } = action.payload;
      if (!params)
        // Add or Change edge
        state.edges = applyNodeChanges(changes, current(state).edges);
      else state.edges = addEdge(params, current(state).edges);
    },
  },
});

export const getNodes = (state) => state.createDiagram.nodes;
export const getEdges = (state) => state.createDiagram.edges;

export const { setNodes, setEdges } = createDiagramSlice.actions;
export default createDiagramSlice.reducer;
