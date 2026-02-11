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
import { Button, Space, message, Modal, Tooltip } from "antd";
import {
  PlusOutlined,
  SaveOutlined,
  ReloadOutlined,
  UndoOutlined,
  RedoOutlined,
  CopyOutlined,
  DeleteOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { orgApi, staffApi } from "../services/api";
import BlockNode from "../components/OrgChart/BlockNode";
import BlockModal from "../components/OrgChart/BlockModal";
import StaffListModal from "../components/OrgChart/StaffListModal";
import JobTitleModal from "../components/OrgChart/JobTitleModal";
import "reactflow/dist/style.css";
import "./OrgChartPage.css";

let blockId = 0;
const getId = () => `block-${Date.now()}-${blockId++}`;
const MAX_HISTORY = 50;

function cleanNodes(nodes) {
  return nodes.map(({ id, type, position, data }) => ({
    id, type, position: { x: position.x, y: position.y },
    data: {
      name: data.name, type: data.type,
      roles: [...(data.roles || [])],
      jobTitleId: data.jobTitleId || null,
    },
  }));
}
function cleanEdges(edges) {
  return edges.map(({ id, source, target, type }) => ({ id, source, target, type }));
}

function snapshotEqual(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

function OrgChartInner() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [dirty, setDirty] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNode, setEditingNode] = useState(null);
  const [allRoles, setAllRoles] = useState([]);
  const [allJobTitles, setAllJobTitles] = useState([]);
  const [staffByBlock, setStaffByBlock] = useState({});
  const [staffModalOpen, setStaffModalOpen] = useState(false);
  const [staffModalBlock, setStaffModalBlock] = useState(null);
  const [histVer, setHistVer] = useState(0);
  const [jobTitleModalOpen, setJobTitleModalOpen] = useState(false);
  const { getViewport } = useReactFlow();

  const pastRef = useRef([]);
  const futureRef = useRef([]);
  const nodesRef = useRef(nodes);
  const edgesRef = useRef(edges);
  const draggingRef = useRef(false);
  const suppressHistory = useRef(false);
  nodesRef.current = nodes;
  edgesRef.current = edges;

  const getSnapshot = useCallback(() => ({
    nodes: cleanNodes(nodesRef.current),
    edges: cleanEdges(edgesRef.current),
  }), []);

  const pushHistory = useCallback(() => {
    if (suppressHistory.current) return;
    const snap = getSnapshot();
    const last = pastRef.current[pastRef.current.length - 1];
    if (last && snapshotEqual(last, snap)) return;
    pastRef.current = [...pastRef.current.slice(-(MAX_HISTORY - 1)), snap];
    futureRef.current = [];
    setHistVer((v) => v + 1);
  }, [getSnapshot]);

  const applySnapshot = useCallback((snap) => {
    suppressHistory.current = true;
    setNodes(snap.nodes);
    setEdges(snap.edges);
    setDirty(true);
    requestAnimationFrame(() => { suppressHistory.current = false; });
    setHistVer((v) => v + 1);
  }, [setNodes, setEdges]);

  const handleUndo = useCallback(() => {
    if (pastRef.current.length === 0) return;
    const current = getSnapshot();
    const snap = pastRef.current[pastRef.current.length - 1];
    pastRef.current = pastRef.current.slice(0, -1);
    futureRef.current = [...futureRef.current, current];
    applySnapshot(snap);
  }, [getSnapshot, applySnapshot]);

  const handleRedo = useCallback(() => {
    if (futureRef.current.length === 0) return;
    const current = getSnapshot();
    const snap = futureRef.current[futureRef.current.length - 1];
    futureRef.current = futureRef.current.slice(0, -1);
    pastRef.current = [...pastRef.current, current];
    applySnapshot(snap);
  }, [getSnapshot, applySnapshot]);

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

  const loadJobTitles = useCallback(async () => {
    try {
      const jts = await orgApi.getJobTitles();
      setAllJobTitles(jts);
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
    loadJobTitles();
    handleLoad(true);
  }, []);

  const handleDuplicate = useCallback(() => {
    const selected = nodesRef.current.filter((n) => n.selected);
    if (selected.length === 0) { message.warning("Select node(s) first"); return; }
    pushHistory();
    const newNodes = selected.map((n, i) => ({
      id: getId(),
      type: n.type,
      position: { x: n.position.x + 40, y: n.position.y + 40 },
      data: { ...n.data, jobTitleId: n.data.jobTitleId || null },
    }));
    setNodes((nds) => [...nds, ...newNodes]);
    setDirty(true);
    message.info(`Duplicated ${selected.length} node(s)`);
  }, [setNodes, pushHistory]);

  const handleDeleteSelected = useCallback(() => {
    const selected = nodesRef.current.filter((n) => n.selected);
    if (selected.length === 0) return;
    pushHistory();
    const ids = new Set(selected.map((n) => n.id));
    setNodes((nds) => nds.filter((n) => !ids.has(n.id)));
    setEdges((eds) => eds.filter((e) => !ids.has(e.source) && !ids.has(e.target)));
    setDirty(true);
  }, [setNodes, setEdges, pushHistory]);

  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault(); handleUndo();
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === "y" || (e.key === "z" && e.shiftKey))) {
        e.preventDefault(); handleRedo();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "d") {
        e.preventDefault(); handleDuplicate();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [handleUndo, handleRedo, handleDuplicate]);

  const openModal = useCallback((nodeId) => {
    setEditingNode(nodeId);
    setModalOpen(true);
  }, []);

  const openStaffModal = useCallback((nodeId) => {
    setStaffModalBlock(nodeId);
    setStaffModalOpen(true);
  }, []);

  const jobTitleMap = useMemo(() => {
    const map = {};
    for (const jt of allJobTitles) map[jt.id] = jt.name;
    return map;
  }, [allJobTitles]);

  const nodeTypes = useMemo(() => ({
    blockNode: (props) => (
      <BlockNode
        {...props}
        data={{
          ...props.data,
          jobTitleName: props.data.jobTitleId ? jobTitleMap[props.data.jobTitleId] : null,
          staff: staffByBlock[props.id] || [],
          onDoubleClick: () => openModal(props.id),
          onStaffClick: () => openStaffModal(props.id),
        }}
      />
    ),
  }), [openModal, openStaffModal, staffByBlock, jobTitleMap]);

  const handleNodesChange = useCallback((changes) => {
    const dragStart = changes.some((c) => c.type === "position" && c.dragging === true);
    const dragEnd = changes.some((c) => c.type === "position" && c.dragging === false);
    const hasRemoval = changes.some((c) => c.type === "remove");
    if (dragStart && !draggingRef.current) {
      draggingRef.current = true;
      pushHistory();
    }
    if (dragEnd) {
      draggingRef.current = false;
      setDirty(true);
    }
    if (hasRemoval) {
      pushHistory();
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
      data: { name: "New Block", type: "department", roles: [], jobTitleId: null },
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
          <Tooltip title="Duplicate selected (Ctrl+D)">
            <Button icon={<CopyOutlined />} onClick={handleDuplicate} />
          </Tooltip>
          <Tooltip title="Delete selected (Del)">
            <Button icon={<DeleteOutlined />} danger onClick={handleDeleteSelected} />
          </Tooltip>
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
          <Button
            icon={<ReloadOutlined />}
            onClick={() => handleLoad(false)}
          >
            Load
          </Button>
          <Button
            icon={<SettingOutlined />}
            onClick={() => setJobTitleModalOpen(true)}
          >
            Job Titles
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
          deleteKeyCode={["Backspace", "Delete"]}
          multiSelectionKeyCode="Shift"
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
        allJobTitles={allJobTitles}
      />
      <StaffListModal
        open={staffModalOpen}
        onCancel={() => { setStaffModalOpen(false); setStaffModalBlock(null); }}
        blockName={(staffModalBlockData?.jobTitleId && jobTitleMap[staffModalBlockData.jobTitleId]) || staffModalBlockData?.name || ""}
        staffList={staffByBlock[staffModalBlock] || []}
      />
      <JobTitleModal
        open={jobTitleModalOpen}
        onCancel={() => setJobTitleModalOpen(false)}
        jobTitles={allJobTitles}
        onRefresh={loadJobTitles}
        api={orgApi}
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
