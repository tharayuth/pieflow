import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Table, Button, Space, message, Popconfirm, Modal, Input, Form } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, FormOutlined } from "@ant-design/icons";
import { formsApi } from "../services/api";
import "./FormsPage.css";

export default function FormsPage() {
  const [forms, setForms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();

  const loadForms = useCallback(async () => {
    setLoading(true);
    try {
      setForms(await formsApi.getForms());
    } catch {
      message.error("Failed to load forms");
    }
    setLoading(false);
  }, []);

  useEffect(() => { loadForms(); }, [loadForms]);

  const handleCreate = async (values) => {
    try {
      const created = await formsApi.createForm(values);
      message.success("Created");
      setModalOpen(false);
      form.resetFields();
      navigate(`/forms/${created.id}`);
    } catch {
      message.error("Create failed");
    }
  };

  const handleUpdate = async (values) => {
    try {
      await formsApi.updateForm(editing.id, values);
      message.success("Updated");
      setModalOpen(false);
      setEditing(null);
      form.resetFields();
      loadForms();
    } catch {
      message.error("Update failed");
    }
  };

  const handleDelete = async (id) => {
    await formsApi.deleteForm(id);
    message.success("Deleted");
    loadForms();
  };

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setModalOpen(true);
  };

  const openEdit = (record) => {
    setEditing(record);
    form.setFieldsValue({ name: record.name, description: record.description });
    setModalOpen(true);
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
      title: "Description",
      dataIndex: "description",
      key: "description",
      render: (v) => v || "—",
    },
    {
      title: "Created",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (v) => new Date(v).toLocaleDateString(),
    },
    {
      title: "Updated",
      dataIndex: "updatedAt",
      key: "updatedAt",
      render: (v) => new Date(v).toLocaleDateString(),
    },
    {
      title: "Actions",
      key: "actions",
      width: 160,
      render: (_, record) => (
        <Space>
          <Button
            size="small"
            icon={<FormOutlined />}
            onClick={() => navigate(`/forms/${record.id}`)}
            title="Open Builder"
          />
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => openEdit(record)}
            title="Edit"
          />
          <Popconfirm title="Delete this form?" onConfirm={() => handleDelete(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />} title="Delete" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div className="forms-page">
      <div className="forms-toolbar">
        <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
          Add Form
        </Button>
      </div>
      <Table
        dataSource={forms}
        columns={columns}
        rowKey="id"
        loading={loading}
        size="middle"
        pagination={{ pageSize: 20 }}
      />
      <Modal
        title={editing ? "Edit Form" : "New Form"}
        open={modalOpen}
        onCancel={() => { setModalOpen(false); setEditing(null); form.resetFields(); }}
        onOk={() => form.submit()}
        okText={editing ? "Save" : "Create"}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={editing ? handleUpdate : handleCreate}
        >
          <Form.Item name="name" label="Name" rules={[{ required: true, message: "Name is required" }]}>
            <Input />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={3} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
