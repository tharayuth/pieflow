import { useState, useCallback, useMemo, useEffect } from "react";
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
import { Button, Space, message, Badge } from "antd";
import {
  PlusOutlined,
  SaveOutlined,
  CloudDownloadOutlined,
} from "@ant-design/icons";
import { orgApi } from "../services/api";
import BlockNode from "../components/OrgChart/BlockNode";
import BlockModal from "../components/OrgChart/BlockModal";
import "reactflow/dist/style.css";
import "./OrgChartPage.css";

let blockId = 0;
const getId = () => `block-${Date.now()}-${blockId++}`;

function OrgChartInner() {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [dirty, setDirty] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNode, setEditingNode] = useState(null);
  const [allRoles, setAllRoles] = useState([]);
  const { getViewport } = useReactFlow();

  const loadRoles = useCallback(async () => {
    try {
      const roles = await orgApi.getRoles();
      setAllRoles(roles);
    } catch {}
  }, []);

  useEffect(() => { loadRoles(); }, [loadRoles]);

  const openModal = useCallback((nodeId) => {
    setEditingNode(nodeId);
    setModalOpen(true);
  }, []);

  const nodeTypes = useMemo(() => ({
    blockNode: (props) => (
      <BlockNode {...props} data={{ ...props.data, onDoubleClick: () => openModal(props.id) }} />
    ),
  }), [openModal]);

  const handleNodesChange = useCallback((changes) => {
    onNodesChange(changes);
    const hasMoved = changes.some((c) => c.type === "position" && c.dragging);
    if (hasMoved) setDirty(true);
  }, [onNodesChange]);

  const handleEdgesChange = useCallback((changes) => {
    onEdgesChange(changes);
    const hasRemoval = changes.some((c) => c.type === "remove");
    if (hasRemoval) setDirty(true);
  }, [onEdgesChange]);

  const onConnect = useCallback((params) => {
    setEdges((eds) => addEdge({ ...params, type: "smoothstep" }, eds));
    setDirty(true);
  }, [setEdges]);

  const addBlock = useCallback(() => {
    const { x, y, zoom } = getViewport();
    const centerX = (-x + 400) / zoom;
    const centerY = (-y + 300) / zoom;
    const newNode = {
      id: getId(),
      type: "blockNode",
      position: { x: centerX, y: centerY },
      data: { name: "New Block", type: "department", roles: [] },
    };
    setNodes((nds) => [...nds, newNode]);
    setDirty(true);
  }, [setNodes, getViewport]);

  const handleSave = useCallback(async () => {
    try {
      const cleanNodes = nodes.map(({ id, type, position, data }) => ({
        id, type, position,
        data: { name: data.name, type: data.type, roles: data.roles },
      }));
      const cleanEdges = edges.map(({ id, source, target, type }) => ({
        id, source, target, type,
      }));
      await orgApi.saveOrgChart(cleanNodes, cleanEdges);
      setDirty(false);
      message.success("Saved");
    } catch {
      message.error("Save failed");
    }
  }, [nodes, edges]);

  const handleLoad = useCallback(async () => {
    try {
      const chart = await orgApi.getOrgChart();
      setNodes(chart.nodes || []);
      setEdges(chart.edges || []);
      setDirty(false);
      message.success("Loaded");
    } catch {
      message.error("Load failed");
    }
  }, [setNodes, setEdges]);

  const editingBlock = editingNode
    ? nodes.find((n) => n.id === editingNode)?.data
    : null;

  const handleCreateRole = useCallback(async (name) => {
    await orgApi.createRole(name);
    await loadRoles();
  }, [loadRoles]);

  const handleModalSave = useCallback((values) => {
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
  }, [editingNode, setNodes]);

  const handleDelete = useCallback(() => {
    setNodes((nds) => nds.filter((n) => n.id !== editingNode));
    setEdges((eds) =>
      eds.filter((e) => e.source !== editingNode && e.target !== editingNode)
    );
    setModalOpen(false);
    setEditingNode(null);
    setDirty(true);
  }, [editingNode, setNodes, setEdges]);

  return (
    <div className="org-chart-page">
      <div className="org-chart-toolbar">
        <Space>
          <Button icon={<PlusOutlined />} onClick={addBlock}>
            Add Block
          </Button>
          <Badge dot={dirty}>
            <Button icon={<SaveOutlined />} type="primary" onClick={handleSave}>
              Save
            </Button>
          </Badge>
          <Button icon={<CloudDownloadOutlined />} onClick={handleLoad}>
            Load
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
