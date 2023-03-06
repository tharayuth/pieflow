import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { Card } from "@fluentui/react-components/unstable";

import { ClipboardTextEdit24Regular, Eye24Filled } from "@fluentui/react-icons";

import { setSettingItem } from "../../../reducers/createDiagramSlice";
import "./role-node.css";
import "../../../css/fluent.css";

import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";
import MainNode from "../MainNode";

function RoleNode(props) {
  const { id, data, isConnectable } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  // const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {}, []);

  const dispatch = useDispatch();

  const [isMouseOver, setIsMouseOver] = useState(false);

  return (
    <MainNode
      id={id}
      data={data}
      nodeProps={props}
      setIsMouseOver={setIsMouseOver}
    >
      <div
        className={`shadow8 role-node`}
        // style={{
        //   border: props?.selected ? "1.5px solid #98DEE6" : "1px solid #0f548c",
        // }}
        onClick={() => {
          // dispatch(setSettingItem({ itemProps: props }));
        }}
        // onMouseEnter={() => setToolbarVisible(true)}
        // onMouseLeave={() => setToolbarVisible(false)}
      >
        {/* <NodeToolbar isVisible={toolbarVisible} position={Position.Top}>
        <div style={{ position: "absolute", bottom: -13 }}>
          <button onClick={() => globalFunc.current.selectAll(props.id)}>
            select
          </button>
        </div>
      </NodeToolbar> */}
        <Handle
          type="target"
          id="top"
          position={Position.Top}
          isConnectable={isConnectable}
          style={{
            //   height: 30,
            //   borderRadius: 0,
            backgroundColor: "grey",
            borderColor: "white",
          }}
        />
        <Handle
          type="target"
          id="bottom"
          position={Position.Bottom}
          isConnectable={isConnectable}
          style={{
            //   height: 30,
            //   borderRadius: 0,
            backgroundColor: "grey",
            borderColor: "white",
          }}
        />
        {/* <div>
        <label htmlFor="text">Text:</label>
        <input id="text" name="text" onChange={onChange} className="nodrag" />
      </div> */}
        <div style={{ padding: 0, margin: 0 }}>
          <div
            className="role-node-title"
            onClick={() => {
              // dispatch(setTest());
            }}
          >
            Form Permission
          </div>
          <div
            className="role-node-edit-title"
            onClick={() => {
              // dispatch(setTest());
            }}
          >
            <ClipboardTextEdit24Regular style={{ height: 15 }} /> แก้ไขได้
          </div>
          <div className="role-node-list">ผู้จัดการแผนก</div>
          <div className="role-node-list">ผู้จัดการสาขา</div>
          <div
            className="role-node-edit-title"
            onClick={() => {
              // dispatch(setTest());
            }}
          >
            <Eye24Filled style={{ height: 15 }} />
            อ่านได้อย่างเดียว
          </div>
          <div className="role-node-list">รองผู้จัดการ</div>
        </div>
      </div>
    </MainNode>
  );
}

export default RoleNode;
