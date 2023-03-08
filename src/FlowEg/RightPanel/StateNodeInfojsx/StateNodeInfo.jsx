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
import "../../../css/state-styles.css";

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
  setNodeDataByIdx,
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
import ColorSelect from "./ColorSelect";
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

  const handleChange = (e, label) => {
    let data = { ...node.data };

    if (label === "title") {
      data = { ...data, title: e.target.value };
    }

    if (label === "text") {
      data = { ...data, status: { ...data.status, text: e.target.value } };
    }

    dispatch(setNodeDataByIdx({ nodeIdx, data }));
  };

  return (
    <>
      <HeadTitle node={node} />
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          paddingTop: 20,
          paddingBottom: 20,
        }}
      >
        <div className={node?.data?.status?.styleName}>
          {node?.data?.status?.text}
        </div>
      </div>
      <ColorSelect nodeIdx={nodeIdx} node={node} />
      <div
        style={{
          // display: "flex",
          // justifyContent: "center",
          // paddingTop: 20,
          // paddingBottom: 20,
          marginTop: 20,
          marginLeft: 10,
          marginRight: 10,
        }}
      >
        <Label size={"small"}>Label :</Label>
        <Input
          size={"small"}
          style={{
            width: "100%",
          }}
          value={node?.data?.title}
          onChange={(e) => {
            handleChange(e, "title");
          }}
        />
      </div>
      <div
        style={{
          // display: "flex",
          // justifyContent: "center",
          // paddingTop: 20,
          // paddingBottom: 20,
          marginTop: 10,
          marginLeft: 10,
          marginRight: 10,
        }}
      >
        <Label size={"small"}>State Text :</Label>
        <Input
          size={"small"}
          style={{
            width: "100%",
          }}
          value={node?.data?.status?.text}
          onChange={(e) => {
            handleChange(e, "text");
          }}
        />
      </div>
    </>
  );
}

export default StateNodeInfo;
