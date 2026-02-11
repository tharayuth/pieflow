import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu } from "antd";
import {
  ApartmentOutlined,
  NodeIndexOutlined,
  TeamOutlined,
  FormOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import "./Sidebar.css";

const items = [
  { key: "/org-chart", icon: <ApartmentOutlined />, label: "Org Chart" },
  { key: "/staff", icon: <TeamOutlined />, label: "Staff" },
  { key: "/forms", icon: <FormOutlined />, label: "Forms" },
  { key: "/flow-editor", icon: <NodeIndexOutlined />, label: "Flow Editor" },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="sidebar" style={{ width: collapsed ? 60 : 200 }}>
      <div
        className="sidebar-toggle"
        onClick={() => setCollapsed(!collapsed)}
      >
        {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </div>
      <Menu
        mode="inline"
        theme="dark"
        inlineCollapsed={collapsed}
        selectedKeys={[location.pathname]}
        items={items}
        onClick={({ key }) => navigate(key)}
      />
    </div>
  );
}
