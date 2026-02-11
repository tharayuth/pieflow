import { Handle, Position } from "reactflow";
import { Tag } from "antd";
import {
  BankOutlined,
  TeamOutlined,
  ApartmentOutlined,
  UserOutlined,
} from "@ant-design/icons";

const typeConfig = {
  company: { color: "#52c41a", icon: <BankOutlined /> },
  branch: { color: "#722ed1", icon: <ApartmentOutlined /> },
  department: { color: "#1677ff", icon: <TeamOutlined /> },
  position: { color: "#fa8c16", icon: <UserOutlined /> },
};

export default function BlockNode({ data }) {
  const cfg = typeConfig[data.type] || typeConfig.department;
  const staff = data.staff || [];
  const displayName = data.type === "position" && data.jobTitleName
    ? data.jobTitleName
    : data.name;

  return (
    <div
      onDoubleClick={() => data.onDoubleClick?.()}
      style={{
        background: "#fff",
        border: `2px solid ${cfg.color}`,
        borderRadius: 8,
        padding: "8px 16px",
        minWidth: 160,
        textAlign: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        cursor: "pointer",
      }}
    >
      <Handle type="target" position={Position.Top} style={{ background: cfg.color }} />
      <div style={{ fontSize: 18, marginBottom: 4 }}>{cfg.icon}</div>
      <div style={{ fontWeight: 600, fontSize: 13 }}>{displayName}</div>
      <Tag color={cfg.color} style={{ marginTop: 4, fontSize: 11 }}>
        {data.type}
      </Tag>
      {data.type === "position" && data.roles?.length > 0 && (
        <div style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 2, justifyContent: "center" }}>
          {data.roles.map((role, i) => (
            <Tag key={i} color="orange" style={{ fontSize: 10, margin: 0 }}>{role}</Tag>
          ))}
        </div>
      )}
      {data.type === "position" && staff.length > 0 && (
        <div style={{ marginTop: 6, borderTop: "1px dashed #eee", paddingTop: 4 }}>
          {staff.length === 1 ? (
            <div style={{ fontSize: 11, color: "#555" }}>
              <UserOutlined style={{ marginRight: 3 }} />
              {staff[0].name}
            </div>
          ) : (
            <div
              onClick={(e) => { e.stopPropagation(); data.onStaffClick?.(); }}
              style={{ fontSize: 11, color: "#1677ff", cursor: "pointer" }}
            >
              <UserOutlined style={{ marginRight: 3 }} />
              {staff.length} staff
            </div>
          )}
        </div>
      )}
      <Handle type="source" position={Position.Bottom} style={{ background: cfg.color }} />
    </div>
  );
}
