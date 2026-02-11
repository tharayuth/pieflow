import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { Button, Space, Input, Collapse, Popover } from "antd";

import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";

import { useDispatch, useSelector } from "react-redux";
// import { DefaultButton, PrimaryButton } from "@fluentui/react";

import {
  makeStyles,
  shorthands,
  Combobox,
  // ComboboxProps,
  Option,
  useId,
  // Input,
  Label,
  // Button,
  Divider,
} from "@fluentui/react-components";

import "reactflow/dist/style.css";
import "../../../css/reactflow.css";
import "../../../css/action-styles.css";
import "../../../css/antd-custom.css";
import "../../../css/global.css";

import ButtonDynamic from "../../../diagram_items/button-dynamic/ButtonDynamic";

import {
  getSettingItem,
  getActionsByNodeId,
  setAction,
  setActionButtonStyle,
  setActionButtonIcon,
  setNodeName,
  actionNodeAddAction,
  actionNodeRemoveAction,
  toggleEditingAction,
  getStateNodeByNodeId,
} from "../../../reducers/createDiagramSlice";

import { Clock24Regular } from "@fluentui/react-icons";

import {
  CloseCircleOutlined,
  CheckCircleOutlined,
  MenuOutlined,
  InfoCircleOutlined,
  ThunderboltOutlined,
  EditOutlined,
  PlusOutlined,
  FormOutlined,
} from "@ant-design/icons";
// import DeleteButton from "./DeleteButton";

const { Panel } = Collapse;
const { TextArea } = Input;

const iconList = {
  CloseCircleOutlined: <CloseCircleOutlined />,
  CheckCircleOutlined: <CheckCircleOutlined />,
};

const useStyles = makeStyles({
  root: {
    // Stack the label above the field with a gap
    display: "grid",
    gridTemplateRows: "repeat(1fr)",
    justifyItems: "start",
    ...shorthands.gap("2px"),
    maxWidth: "50px",
    // height: "500px",
    width: "50px",
  },
  combo: { width: "50px", maxWidth: "50px" },
});

function HeadTitle({ node }) {
  const dispatch = useDispatch();

  const settingItem = useSelector(getSettingItem);

  return (
    <div
      style={{
        // width: "100%",
        border: "1px solid #424242",
        background: "#115ea3",
        color: "white",
        fontSize: "0.9em",
        padding: 5,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", height: 28 }}>
        <FormOutlined />
        <div style={{ flex: 1, marginLeft: 5 }}>State</div>
      </div>
    </div>
  );
}

export default HeadTitle;
