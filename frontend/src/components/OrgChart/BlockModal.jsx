import { useState, useEffect } from "react";
import { Modal, Form, Input, Select, Tag, Button, Space, Popconfirm } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";

export default function BlockModal({
  open, block, onCancel, onSave, onDelete,
  allRoles, onCreateRole,
  allJobTitles,
}) {
  const [form] = Form.useForm();
  const [roles, setRoles] = useState([]);
  const [roleInput, setRoleInput] = useState("");
  const [blockType, setBlockType] = useState("department");

  useEffect(() => {
    if (open && block) {
      form.setFieldsValue({
        name: block.name,
        type: block.type,
        jobTitleId: block.jobTitleId || undefined,
      });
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
    if (val !== "position") {
      setRoles([]);
      form.setFieldValue("jobTitleId", undefined);
    }
  };

  const handleOk = async () => {
    const values = await form.validateFields();
    const isPosition = values.type === "position";
    const jt = isPosition && values.jobTitleId
      ? (allJobTitles || []).find((j) => j.id === values.jobTitleId)
      : null;
    onSave({
      ...values,
      name: isPosition ? (jt?.name || values.name) : values.name,
      roles: isPosition ? roles : [],
      jobTitleId: isPosition ? (values.jobTitleId || null) : null,
    });
  };

  const jobTitleOptions = (allJobTitles || []).map((jt) => ({
    label: jt.name,
    value: jt.id,
  }));

  const availableOptions = allRoles
    .filter((r) => !roles.includes(r.name))
    .map((r) => ({ value: r.name, label: r.name }));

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
        {blockType === "position" ? (
          <Form.Item name="jobTitleId" label="Job Title" rules={[{ required: true, message: "Please select a job title" }]}>
            <Select
              showSearch
              allowClear
              placeholder="Select job title..."
              options={jobTitleOptions}
              filterOption={(input, option) =>
                option.label.toLowerCase().includes(input.toLowerCase())
              }
            />
          </Form.Item>
        ) : (
          <Form.Item name="name" label="Name" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
        )}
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
            <Select
              showSearch
              value={roleInput || undefined}
              onChange={(val) => {
                setRoleInput(val);
                if (val && !roles.includes(val)) {
                  setRoles([...roles, val]);
                  setRoleInput("");
                }
              }}
              options={availableOptions}
              placeholder="Select role..."
              filterOption={(input, option) =>
                option.label.toLowerCase().includes(input.toLowerCase())
              }
              style={{ flex: 1 }}
              allowClear
            />
            <Button icon={<PlusOutlined />} onClick={addRole} />
          </Space.Compact>
        </>
      )}
    </Modal>
  );
}
