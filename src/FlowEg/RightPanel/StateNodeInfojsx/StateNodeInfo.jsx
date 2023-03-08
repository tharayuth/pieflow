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
import HeadTitle from "./HeadTitle";
// import DeleteButton from "./DeleteButton";

const { Panel } = Collapse;
const { TextArea } = Input;

const iconList = {
  CloseCircleOutlined: <CloseCircleOutlined />,
  CheckCircleOutlined: <CheckCircleOutlined />,
};

function StateNodeInfo() {
  const dispatch = useDispatch();

  const settingItem = useSelector(getSettingItem);

  const [nodeIdx, node] = useSelector(
    getStateNodeByNodeId({ nodeId: settingItem.id })
  );

  return (
    <>
      <HeadTitle node={node} />
      <div>{node?.data?.status?.text}</div>
    </>
  );
}

export default StateNodeInfo;
