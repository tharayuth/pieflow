import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { Button, Space } from "antd";
import { PartitionOutlined } from "@ant-design/icons";

import { setSettingItem } from "../../reducers/createDiagramSlice";
// import "./state-node.css";
// import "../../../css/fluent.css";
// import SourceHandle from "../../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

function MainNode(props) {
  const { data, isConnectable, id, nodeProps } = props;
  // const nodeId = useNodeId();

  const [localData, setLocalData] = useState(null);

  // const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {}, []);

  const dispatch = useDispatch();

  // useEffect(() => {
  //   setLocalData(null);
  //   setTimeout(() => {
  //     setLocalData(data);
  //   }, 100);
  // }, [data]);

  const showNodeInfo = () => {};

  return (
    <div
      className={`${nodeProps?.selected ? "node-selected" : ""} `}
      style={{ position: "relative", fontSize: "0.9em" }}
      onClick={showNodeInfo}
      onMouseEnter={() => {
        setToolbarVisible(true);
        props?.setIsMouseOver(true);
      }}
      onMouseLeave={() => {
        setToolbarVisible(false);
        props?.setIsMouseOver(false);
      }}
    >
      <div
        style={{
          position: "absolute",
          display: toolbarVisible ? "" : "none",
          top: -20,
          right: -1,
          zIndex: 1,
        }}
      >
        <Button
          size="small"
          onClick={() => globalFunc.current.selectAll(props.id)}
          icon={<PartitionOutlined size="small" />}
        ></Button>
      </div>
      <div>{props.children}</div>
    </div>
  );
}

export default MainNode;
