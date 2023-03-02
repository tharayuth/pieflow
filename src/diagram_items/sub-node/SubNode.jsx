import { useCallback, useEffect, useState, useContext, useMemo } from "react";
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

import {
  setSettingItem,
  getSelectByNodeID,
  getPositionByNodeID,
  setNodes,
  setNodePositionByNodeId,
} from "../../reducers/createDiagramSlice";
import "./sub-node.css";
import "../../css/fluent.css";
import SourceHandle from "../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

function SubNode(props) {
  const { data, isConnectable, id, xPos, yPos } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {}, []);

  const dispatch = useDispatch();

  const [diffXY, setDiffXY] = useState({ x: 0, y: 0 });
  const position = useSelector(getPositionByNodeID({ nodeId: data.parent }));

  useMemo(() => {
    setDiffXY({ x: position.x - xPos, y: position.y - yPos });

    console.log("diffXY", diffXY);
  }, []);

  useMemo(() => {
    console.log("diffXY", diffXY);
  }, [diffXY]);

  useEffect(() => {
    dispatch(
      setNodePositionByNodeId({
        nodeId: id,
        position: { x: position.x - diffXY.x, y: position.y - diffXY.y },
      })
    );
  }, [position]);

  return <div>sub node : {props.data.parent}</div>;
}

export default SubNode;
