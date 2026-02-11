import { useState, useEffect, useCallback } from "react";
import { Table, Button, Space, message, Popconfirm, Tag } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { staffApi, orgApi } from "../services/api";
import StaffModal from "../components/Staff/StaffModal";
import HierarchyBreadcrumb from "../components/Staff/HierarchyBreadcrumb";
import "./StaffPage.css";

export default function StaffPage() {
  const [staffList, setStaffList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [hierarchyMap, setHierarchyMap] = useState({});
  const [blockMap, setBlockMap] = useState({});
  const [jobTitleMap, setJobTitleMap] = useState({});

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [staff, chart, jts] = await Promise.all([
        staffApi.getStaff(),
        orgApi.getOrgChart(),
        orgApi.getJobTitles(),
      ]);
      setStaffList(staff);

      const nodes = chart.nodes || [];
      const bMap = {};
      nodes.forEach((n) => { bMap[n.id] = n.data; });
      setBlockMap(bMap);

      const jtMap = {};
      for (const jt of jts) jtMap[jt.id] = jt.name;
      setJobTitleMap(jtMap);

      const hMap = {};
      for (const s of staff) {
        if (s.blockId) {
          try {
            hMap[s.id] = await staffApi.getStaffHierarchy(s.id);
          } catch {}
        }
      }
      setHierarchyMap(hMap);
    } catch {
      message.error("Failed to load data");
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const handleSave = async (values) => {
    try {
      if (editing) {
        await staffApi.updateStaff(editing.id, values);
        message.success("Updated");
      } else {
        await staffApi.createStaff(values);
        message.success("Created");
      }
      setModalOpen(false);
      setEditing(null);
      loadData();
    } catch {
      message.error("Save failed");
    }
  };

  const handleDelete = async (id) => {
    await staffApi.deleteStaff(id);
    message.success("Deleted");
    loadData();
  };

  const columns = [
    { title: "Name", dataIndex: "name", key: "name", sorter: (a, b) => a.name.localeCompare(b.name) },
    { title: "Email", dataIndex: "email", key: "email" },
    { title: "Phone", dataIndex: "phone", key: "phone", render: (v) => v || "—" },
    {
      title: "Position",
      key: "position",
      render: (_, record) => {
        const block = blockMap[record.blockId];
        if (!block) return "—";
        const roles = record.roles || [];
        return (
          <Space size={4} wrap>
            <Tag color="orange">{(block.jobTitleId && jobTitleMap[block.jobTitleId]) || block.name}</Tag>
            {roles.map((r) => <Tag key={r}>{r}</Tag>)}
          </Space>
        );
      },
    },
    {
      title: "Organization Chain",
      key: "hierarchy",
      render: (_, record) => <HierarchyBreadcrumb chain={hierarchyMap[record.id]} />,
    },
    {
      title: "Actions",
      key: "actions",
      width: 120,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => { setEditing(record); setModalOpen(true); }}
          />
          <Popconfirm title="Delete?" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="staff-page">
      <div className="staff-toolbar">
        <Button type="primary" icon={<PlusOutlined />} onClick={() => { setEditing(null); setModalOpen(true); }}>
          Add Staff
        </Button>
      </div>
      <Table
        dataSource={staffList}
        columns={columns}
        rowKey="id"
        loading={loading}
        size="middle"
        pagination={{ pageSize: 20 }}
      />
      <StaffModal
        open={modalOpen}
        staff={editing}
        onCancel={() => { setModalOpen(false); setEditing(null); }}
        onSave={handleSave}
      />
    </div>
  );
}
