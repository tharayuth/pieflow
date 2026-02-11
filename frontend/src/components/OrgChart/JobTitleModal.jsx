import { useState, useEffect } from "react";
import { Modal, Table, Button, Input, Space, Popconfirm, message } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, CheckOutlined, CloseOutlined } from "@ant-design/icons";

export default function JobTitleModal({ open, onCancel, jobTitles, onRefresh, api }) {
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    if (open) { setAdding(false); setEditId(null); }
  }, [open]);

  const handleAdd = async () => {
    const name = newName.trim();
    if (!name) return;
    try {
      await api.createJobTitle(name);
      setNewName("");
      setAdding(false);
      onRefresh();
      message.success("Added");
    } catch {
      message.error("Failed");
    }
  };

  const handleUpdate = async (id) => {
    const name = editName.trim();
    if (!name) return;
    try {
      await api.updateJobTitle(id, name);
      setEditId(null);
      onRefresh();
      message.success("Updated");
    } catch {
      message.error("Failed");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteJobTitle(id);
      onRefresh();
      message.success("Deleted");
    } catch {
      message.error("Failed");
    }
  };

  const columns = [
    {
      title: "Job Title",
      dataIndex: "name",
      key: "name",
      render: (text, record) =>
        editId === record.id ? (
          <Input
            size="small"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            onPressEnter={() => handleUpdate(record.id)}
            autoFocus
          />
        ) : (
          text
        ),
    },
    {
      title: "Actions",
      key: "actions",
      width: 100,
      render: (_, record) =>
        editId === record.id ? (
          <Space size={4}>
            <Button size="small" type="text" icon={<CheckOutlined />} onClick={() => handleUpdate(record.id)} />
            <Button size="small" type="text" icon={<CloseOutlined />} onClick={() => setEditId(null)} />
          </Space>
        ) : (
          <Space size={4}>
            <Button
              size="small"
              type="text"
              icon={<EditOutlined />}
              onClick={() => { setEditId(record.id); setEditName(record.name); }}
            />
            <Popconfirm title="Delete?" onConfirm={() => handleDelete(record.id)}>
              <Button size="small" type="text" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          </Space>
        ),
    },
  ];

  return (
    <Modal
      title="Manage Job Titles"
      open={open}
      onCancel={onCancel}
      footer={null}
      width={480}
    >
      <div style={{ marginBottom: 12 }}>
        {adding ? (
          <Space.Compact style={{ width: "100%" }}>
            <Input
              placeholder="New job title..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onPressEnter={handleAdd}
              autoFocus
            />
            <Button type="primary" onClick={handleAdd}>Add</Button>
            <Button onClick={() => { setAdding(false); setNewName(""); }}>Cancel</Button>
          </Space.Compact>
        ) : (
          <Button icon={<PlusOutlined />} onClick={() => setAdding(true)}>
            Add Job Title
          </Button>
        )}
      </div>
      <Table
        dataSource={jobTitles}
        columns={columns}
        rowKey="id"
        size="small"
        pagination={false}
      />
    </Modal>
  );
}
