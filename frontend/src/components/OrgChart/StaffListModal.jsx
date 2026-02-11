import { Modal, Table, Tag, Space } from "antd";

const columns = [
  { title: "Name", dataIndex: "name", key: "name" },
  { title: "Email", dataIndex: "email", key: "email" },
  { title: "Phone", dataIndex: "phone", key: "phone", render: (v) => v || "—" },
  {
    title: "Roles",
    dataIndex: "roles",
    key: "roles",
    render: (roles) => (
      <Space size={2} wrap>
        {(roles || []).map((r) => <Tag key={r}>{r}</Tag>)}
      </Space>
    ),
  },
];

export default function StaffListModal({ open, onCancel, blockName, staffList }) {
  return (
    <Modal
      title={`Staff — ${blockName}`}
      open={open}
      onCancel={onCancel}
      footer={null}
      width={600}
    >
      <Table
        dataSource={staffList}
        columns={columns}
        rowKey="id"
        size="small"
        pagination={false}
      />
    </Modal>
  );
}
