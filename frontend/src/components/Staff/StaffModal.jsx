import { useState, useEffect } from "react";
import { Modal, Form, Input, Select } from "antd";
import { orgApi, staffApi } from "../../services/api";
import { useMemo } from "react";
import HierarchyBreadcrumb from "./HierarchyBreadcrumb";

export default function StaffModal({ open, staff, onCancel, onSave }) {
  const [form] = Form.useForm();
  const [blocks, setBlocks] = useState([]);
  const [allNodes, setAllNodes] = useState([]);
  const [jobTitles, setJobTitles] = useState([]);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [hierarchy, setHierarchy] = useState([]);

  const jobTitleMap = useMemo(() => {
    const map = {};
    for (const jt of jobTitles) map[jt.id] = jt.name;
    return map;
  }, [jobTitles]);

  useEffect(() => {
    if (!open) return;
    Promise.all([orgApi.getOrgChart(), orgApi.getJobTitles()]).then(([chart, jts]) => {
      const nodes = chart.nodes || [];
      setAllNodes(nodes);
      setBlocks(nodes.filter((n) => n.data.type === "position"));
      setJobTitles(jts);
    });
  }, [open]);

  useEffect(() => {
    if (open && staff) {
      form.setFieldsValue({
        name: staff.name,
        email: staff.email,
        phone: staff.phone,
        blockId: staff.blockId,
        roles: staff.roles || [],
      });
      setSelectedBlock(staff.blockId);
    } else if (open) {
      form.resetFields();
      setSelectedBlock(null);
      setHierarchy([]);
    }
  }, [open, staff, form]);

  useEffect(() => {
    if (!selectedBlock) { setHierarchy([]); return; }
    staffApi.getBlockHierarchy(selectedBlock).then(setHierarchy).catch(() => setHierarchy([]));
  }, [selectedBlock]);

  const selectedBlockData = allNodes.find((n) => n.id === selectedBlock)?.data;
  const roleOptions = (selectedBlockData?.roles || []).map((r) => ({ label: r, value: r }));

  const handleBlockChange = (val) => {
    setSelectedBlock(val);
    form.setFieldValue("roles", []);
  };

  const handleOk = async () => {
    const values = await form.validateFields();
    onSave(values);
  };

  return (
    <Modal
      title={staff ? "Edit Staff" : "Add Staff"}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      destroyOnClose
    >
      <Form form={form} layout="vertical">
        <Form.Item name="name" label="Name" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>
        <Form.Item name="phone" label="Phone">
          <Input />
        </Form.Item>
        <Form.Item name="blockId" label="Position">
          <Select
            allowClear
            placeholder="Select position block..."
            onChange={handleBlockChange}
            options={blocks.map((b) => ({
              label: `${(b.data.jobTitleId && jobTitleMap[b.data.jobTitleId]) || b.data.name} (${b.data.roles?.join(", ") || "no roles"})`,
              value: b.id,
            }))}
          />
        </Form.Item>
        {selectedBlock && roleOptions.length > 0 && (
          <Form.Item name="roles" label="Roles">
            <Select
              mode="multiple"
              allowClear
              placeholder="Select roles..."
              options={roleOptions}
            />
          </Form.Item>
        )}
      </Form>
      {hierarchy.length > 0 && (
        <div style={{ marginTop: 8 }}>
          <div style={{ fontSize: 12, color: "#666", marginBottom: 4 }}>Organization Chain:</div>
          <HierarchyBreadcrumb chain={hierarchy} />
        </div>
      )}
    </Modal>
  );
}
