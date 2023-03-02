import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";
import { Toolbar, ToolbarButton, Tooltip } from "@fluentui/react-components";

import {
  TextUnderline24Regular,
  TextBold24Regular,
  TextItalic24Regular,
  Highlight24Filled,
} from "@fluentui/react-icons";

import { setSettingItem } from "../../reducers/createDiagramSlice";
// import "./state-node.css";
// import "../../../css/fluent.css";
// import SourceHandle from "../../node-handle/SourceHandle";
// import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";

function MainNode(props) {
  const { data, isConnectable, id } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  //   const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {}, []);

  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);

  // useEffect(() => {
  //
  // }, [props]);

  return <div style={{ border: "1px solid red" }}>{props.children}</div>;
}

export default MainNode;
