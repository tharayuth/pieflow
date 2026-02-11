import { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Tag, Button, Space, Popconfirm, AutoComplete } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";

export default function BlockModal({ open, block, onCancel, onSave, onDelete, allRoles, onCreateRole }) {
  const [form] = Form.useForm();
  const [roles, setRoles] = useState([]);
  const [roleInput, setRoleInput] = useState("");
  const [blockType, setBlockType] = useState("department");

  useEffect(() => {
    if (open && block) {
      form.setFieldsValue({ name: block.name, type: block.type });
      setBlockType(block.type);
      setRoles(block.type === "position" ? (block.roles || []) : []);
      setRoleInput("");
    }
  }, [open, block, form]);

  const addRole = async () => {
    const trimmed = roleInput.trim();
    if (!trimmed || roles.includes(trimmed)) return;
    if (!allRoles.some((r) => r.name === trimmed)) {
      await onCreateRole(trimmed);
    }
    setRoles([...roles, trimmed]);
    setRoleInput("");
  };

  const removeRole = (role) => {
    setRoles(roles.filter((r) => r !== role));
  };

  const handleTypeChange = (val) => {
    setBlockType(val);
    if (val !== "position") setRoles([]);
  };

  const handleOk = async () => {
    const values = await form.validateFields();
    onSave({ ...values, roles: values.type === "position" ? roles : [] });
  };

  const availableOptions = allRoles
    .filter((r) => !roles.includes(r.name))
    .map((r) => ({ value: r.name }));

  return (
    <Modal
      title="Edit Block"
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      footer={[
        <Popconfirm
          key="delete"
          title="Delete this block?"
          onConfirm={onDelete}
          okText="Yes"
          cancelText="No"
        >
          <Button danger icon={<DeleteOutlined />}>Delete</Button>
        </Popconfirm>,
        <Button key="cancel" onClick={onCancel}>Cancel</Button>,
        <Button key="ok" type="primary" onClick={handleOk}>Save</Button>,
      ]}
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="type" label="Type" initialValue="department">
          <Select onChange={handleTypeChange}
            options={[
              { label: "Company", value: "company" },
              { label: "Branch", value: "branch" },
              { label: "Department", value: "department" },
              { label: "Position", value: "position" },
            ]}
          />
        </Form.Item>
      </Form>
      {blockType === "position" && (
        <>
          <div style={{ marginBottom: 8, fontWeight: 500 }}>Roles</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 8 }}>
            {roles.map((role) => (
              <Tag key={role} color="orange" closable onClose={() => removeRole(role)}>
                {role}
              </Tag>
            ))}
          </div>
          <Space.Compact style={{ width: "100%" }}>
            <AutoComplete
              value={roleInput}
              onChange={setRoleInput}
              options={availableOptions}
              placeholder="Select or create role..."
              filterOption={(input, option) =>
                option.value.toLowerCase().includes(input.toLowerCase())
              }
              style={{ flex: 1 }}
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addRole(); } }}
            />
            <Button icon={<PlusOutlined />} onClick={addRole} />
          </Space.Compact>
        </>
      )}
    </Modal>
  );
}
