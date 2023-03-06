import { useCallback, useState, useContext, useRef, useEffect } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { Popover } from "antd";

import ButtonDynamic from "../../button-dynamic/ButtonDynamic";

import { ThunderboltOutlined } from "@ant-design/icons";

import {
  setSettingItem,
  getActionsByNodeId,
  actionNodeAddAction,
} from "../../../reducers/createDiagramSlice";
import "./action-node.css";
import "../../../css/fluent.css";
import "../../../css/global.css";

import SourceHandle from "../../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";
import MainNode from "../MainNode";

const handleStyle = { left: 10 };

function CustomHandle(props) {
  const { id, position, type, style, data, isConnectable } = props;

  // const [localData, setLocalData] = useState(null);
  const [arrayHandles, setArrayHandles] = useState(null);
  const onChange = useCallback((evt) => {}, []);
  const dispatch = useDispatch();

  const [divH, setDivH] = useState(null);

  const nodeDivRef = useRef(null);

  const [isShow, setShow] = useState(false);

  //   useEffect(() => {
  //     if (data?.actions) {
  //       setDivH(null);
  //       setTimeout(() => {
  //         setShow(true);
  //       }, 1000);
  //     }
  //   }, [data]);

  useEffect(() => {
    setTimeout(() => {
      setShow(true);
    }, 1000);
  }, []);

  // useEffect(() => {
  //   setTimeout(() => {
  //     if (data?.actions?.length > 0) {
  //     } else {
  //       if (data?.actions) dispatch(actionNodeAddAction({ nodeIdx: id }));
  //     }
  //   }, 1000);
  // }, []);

  return (
    <>
      {true && (
        <Handle
          type={type}
          position={position}
          id={id}
          style={style}
          isConnectable={isConnectable}
        />
      )}
    </>
  );
}
export default CustomHandle;
