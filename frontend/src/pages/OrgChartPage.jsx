import { useState, useCallback, useMemo, useEffect, useRef } from "react";
import ReactFlow, {
  ReactFlowProvider,
  useNodesState,
  useEdgesState,
  addEdge,
  Controls,
  Background,
  MiniMap,
  useReactFlow,
} from "reactflow";
import { useBlocker } from "react-router-dom";
import { Button, Space, message, Modal } from "antd";
import {
  PlusOutlined,
  SaveOutlined,
  UndoOutlined,
  RedoOutlined,
} from "@ant-design/icons";
import { orgApi, staffApi } from "../services/api";
import BlockNode from "../components/OrgChart/BlockNode";
import BlockModal from "../components/OrgChart/BlockModal";
import StaffListModal from "../components/OrgChart/StaffListModal";
import "reactflow/dist/style.css";
import "./OrgChartPage.css";

let blockId = 0;
const getId = () => `block-${Date.now()}-${blockId++}`;
const MAX_HISTORY = 50;

function cleanNodes(nodes) {
  return nodes.map(({ id, type, position, data }) => ({
    id, type, position: { x: position.x, y: position.y },
    data: { name: data.name, type: data.type, roles: [...(data.roles || [])] },
  }));
}
function cleanEdges(edges) {
  return edges.map(({ id, source, target, type }) => ({ id, source, target, type }));
}

function OrgChartInner() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [dirty, setDirty] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNode, setEditingNode] = useState(null);
  const [allRoles, setAllRoles] = useState([]);
  const [staffByBlock, setStaffByBlock] = useState({});
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [staffModalBlock, setStaffModalBlock] = useState(null);
  const [histVer, setHistVer] = useState(0);
  const { getViewport } = useReactFlow();

  const pastRef = useRef([]);
  const futureRef = useRef([]);
  const nodesRef = useRef(nodes);
  const edgesRef = useRef(edges);
  const draggingRef = useRef(false);
  const skipNextPush = useRef(false);
  nodesRef.current = nodes;
  edgesRef.current = edges;

  const getSnapshot = () => ({
    nodes: cleanNodes(nodesRef.current),
    edges: cleanEdges(edgesRef.current),
  });

  const pushHistory = useCallback(() => {
    if (skipNextPush.current) { skipNextPush.current = false; return; }
    pastRef.current = [...pastRef.current.slice(-(MAX_HISTORY - 1)), getSnapshot()];
    futureRef.current = [];
    setHistVer((v) => v + 1);
  }, []);

  const handleUndo = useCallback(() => {
    if (pastRef.current.length === 0) return;
    const snap = pastRef.current[pastRef.current.length - 1];
    pastRef.current = pastRef.current.slice(0, -1);
    futureRef.current = [...futureRef.current, getSnapshot()];
    skipNextPush.current = true;
    setNodes(snap.nodes);
    setEdges(snap.edges);
    setDirty(true);
    setHistVer((v) => v + 1);
  }, [setNodes, setEdges]);

  const handleRedo = useCallback(() => {
    if (futureRef.current.length === 0) return;
    const snap = futureRef.current[futureRef.current.length - 1];
    futureRef.current = futureRef.current.slice(0, -1);
    pastRef.current = [...pastRef.current, getSnapshot()];
    skipNextPush.current = true;
    setNodes(snap.nodes);
    setEdges(snap.edges);
    setDirty(true);
    setHistVer((v) => v + 1);
  }, [setNodes, setEdges]);

  const resetHistory = useCallback(() => {
    pastRef.current = [];
    futureRef.current = [];
    setHistVer((v) => v + 1);
  }, []);

  const canUndo = pastRef.current.length > 0;
  const canRedo = futureRef.current.length > 0;

  const blocker = useBlocker(dirty);

  useEffect(() => {
    if (blocker.state === "blocked") {
      Modal.confirm({
        title: "Unsaved Changes",
        content: "You have unsaved changes. Leave without saving?",
        okText: "Leave",
        okType: "danger",
        cancelText: "Stay",
        onOk: () => blocker.proceed(),
        onCancel: () => blocker.reset(),
      });
    }
  }, [blocker]);

  const loadRoles = useCallback(async () => {
    try {
      const roles = await orgApi.getRoles();
      setAllRoles(roles);
    } catch {}
  }, []);

  const loadStaff = useCallback(async () => {
    try {
      const staff = await staffApi.getStaff();
      const map = {};
      for (const s of staff) {
        if (!s.blockId) continue;
        if (!map[s.blockId]) map[s.blockId] = [];
        map[s.blockId].push(s);
      }
      setStaffByBlock(map);
    } catch {}
  }, []);

  const handleLoad = useCallback(async (silent) => {
    try {
      const chart = await orgApi.getOrgChart();
      setNodes(chart.nodes || []);
      setEdges(chart.edges || []);
      setDirty(false);
      resetHistory();
      loadStaff();
      if (!silent) message.success("Loaded");
    } catch {
      if (!silent) message.error("Load failed");
    }
  }, [setNodes, setEdges, loadStaff, resetHistory]);

  useEffect(() => {
    loadRoles();
    handleLoad(true);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault(); handleUndo();
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) {
        e.preventDefault(); handleRedo();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleUndo, handleRedo]);

  const openModal = useCallback((nodeId) => {
    setEditingNode(nodeId);
    setModalOpen(true);
  }, []);

  const openStaffModal = useCallback((nodeId) => {
    setStaffModalBlock(nodeId);
    setStaffModalOpen(true);
  }, []);

  const nodeTypes = useMemo(() => ({
    blockNode: (props) => (
      <BlockNode
        {...props}
        data={{
          ...props.data,
          staff: staffByBlock[props.id] || [],
          onDoubleClick: () => openModal(props.id),
          onStaffClick: () => openStaffModal(props.id),
        }}
      />
    ),
  }), [openModal, openStaffModal, staffByBlock]);

  const handleNodesChange = useCallback((changes) => {
    const dragStart = changes.some((c) => c.type === "position" && c.dragging === true);
    const dragEnd = changes.some((c) => c.type === "position" && c.dragging === false);
    if (dragStart && !draggingRef.current) {
      draggingRef.current = true;
      pushHistory();
    }
    if (dragEnd) {
      draggingRef.current = false;
      setDirty(true);
    }
    onNodesChange(changes);
  }, [onNodesChange, pushHistory]);

  const handleEdgesChange = useCallback((changes) => {
    const hasRemoval = changes.some((c) => c.type === "remove");
    if (hasRemoval) { pushHistory(); setDirty(true); }
    onEdgesChange(changes);
  }, [onEdgesChange, pushHistory]);

  const onConnect = useCallback((params) => {
    pushHistory();
    setEdges((eds) => addEdge({ ...params, type: "smoothstep" }, eds));
    setDirty(true);
  }, [setEdges, pushHistory]);

  const addBlock = useCallback(() => {
    pushHistory();
    const { x, y, zoom } = getViewport();
    const centerX = (-x + 400) / zoom;
    const centerY = (-y + 300) / zoom;
    setNodes((nds) => [...nds, {
      id: getId(),
      type: "blockNode",
      position: { x: centerX, y: centerY },
      data: { name: "New Block", type: "department", roles: [] },
    }]);
    setDirty(true);
  }, [setNodes, getViewport, pushHistory]);

  const handleSave = useCallback(async () => {
    try {
      await orgApi.saveOrgChart(cleanNodes(nodes), cleanEdges(edges));
      setDirty(false);
      message.success("Saved");
    } catch {
      message.error("Save failed");
    }
  }, [nodes, edges]);

  const editingBlock = editingNode
    ? nodes.find((n) => n.id === editingNode)?.data
    : null;

  const handleCreateRole = useCallback(async (name) => {
    await orgApi.createRole(name);
    await loadRoles();
  }, [loadRoles]);

  const handleModalSave = useCallback((values) => {
    pushHistory();
    setNodes((nds) =>
      nds.map((n) =>
        n.id === editingNode
          ? { ...n, data: { ...n.data, ...values } }
          : n
      )
    );
    setModalOpen(false);
    setEditingNode(null);
    setDirty(true);
  }, [editingNode, setNodes, pushHistory]);

  const handleDelete = useCallback(() => {
    pushHistory();
    setNodes((nds) => nds.filter((n) => n.id !== editingNode));
    setEdges((eds) =>
      eds.filter((e) => e.source !== editingNode && e.target !== editingNode)
    );
    setModalOpen(false);
    setEditingNode(null);
    setDirty(true);
  }, [editingNode, setNodes, setEdges, pushHistory]);

  const staffModalBlockData = staffModalBlock
    ? nodes.find((n) => n.id === staffModalBlock)?.data
    : null;

  return (
    <div className="org-chart-page">
      <div className="org-chart-toolbar">
        <Space>
          <Button icon={<PlusOutlined />} onClick={addBlock}>
            Add Block
          </Button>
          <Button
            icon={<UndoOutlined />}
            disabled={!canUndo}
            onClick={handleUndo}
            title="Undo (Ctrl+Z)"
          />
          <Button
            icon={<RedoOutlined />}
            disabled={!canRedo}
            onClick={handleRedo}
            title="Redo (Ctrl+Y)"
          />
          <Button
            icon={<SaveOutlined />}
            type="primary"
            danger={dirty}
            onClick={handleSave}
          >
            Save
          </Button>
        </Space>
      </div>
      <div className="org-chart-canvas">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={handleNodesChange}
          onEdgesChange={handleEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          deleteKeyCode="Backspace"
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Controls />
          <Background />
          <MiniMap />
        </ReactFlow>
      </div>
      <BlockModal
        open={modalOpen}
        block={editingBlock}
        onCancel={() => { setModalOpen(false); setEditingNode(null); }}
        onSave={handleModalSave}
        onDelete={handleDelete}
        allRoles={allRoles}
        onCreateRole={handleCreateRole}
      />
      <StaffListModal
        open={staffModalOpen}
        onCancel={() => { setStaffModalOpen(false); setStaffModalBlock(null); }}
        blockName={staffModalBlockData?.name || ""}
        staffList={staffByBlock[staffModalBlock] || []}
      />
    </div>
  );
}

export default function OrgChartPage() {
  return (
    <ReactFlowProvider>
      <OrgChartInner />
    </ReactFlowProvider>
  );
}
