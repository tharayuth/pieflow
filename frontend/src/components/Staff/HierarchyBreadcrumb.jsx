import { Tag, Tooltip } from "antd";
import { RightOutlined, UserOutlined } from "@ant-design/icons";

const typeColors = {
  company: "#52c41a",
  branch: "#722ed1",
  department: "#1677ff",
  position: "#fa8c16",
};

export default function HierarchyBreadcrumb({ chain }) {
  if (!chain?.length) return <span style={{ color: "#999" }}>—</span>;

  return (
    <span style={{ display: "inline-flex", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
      {chain.map((item, i) => (
        <span key={item.id} style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
          {i > 0 && <RightOutlined style={{ fontSize: 10, color: "#bbb" }} />}
          <Tag color={typeColors[item.type] || "#999"} style={{ margin: 0, fontSize: 11 }}>
            {item.name}
          </Tag>
          {item.staffNames?.length > 0 && (
            <Tooltip title={item.staffNames.join(", ")}>
              <Tag
                icon={<UserOutlined />}
                style={{ margin: 0, fontSize: 10, cursor: "default" }}
              >
                {item.staffNames.length <= 2
                  ? item.staffNames.join(", ")
                  : `${item.staffNames[0]} +${item.staffNames.length - 1}`}
              </Tag>
            </Tooltip>
          )}
        </span>
      ))}
    </span>
  );
}
