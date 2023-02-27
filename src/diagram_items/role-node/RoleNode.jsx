import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import {} from "../../reducers/createDiagramSlice";
import "./role-node.css";
import SourceHandle from "../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

function RoleNode(props) {
  const { data, isConnectable } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {
    // console.log(evt.target.value);
  }, []);

  const dispatch = useDispatch();

  return (
    <div
      className="role-node"
      style={{
        border: props?.selected ? "1.5px solid #98DEE6" : "1px solid grey",
      }}
      onClick={() => console.log("RoleNode", props.id)}
      onMouseEnter={() => setToolbarVisible(true)}
      onMouseLeave={() => setToolbarVisible(false)}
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
          style={{}}
          onClick={() => {
            // console.log(props);
            // dispatch(setTest());
          }}
        >
          Form Perrmission
        </div>
        <div
          className="role-node-edit-title"
          onClick={() => {
            // console.log(props);
            // dispatch(setTest());
          }}
        >
          แก้ไขได้
        </div>
        <div className="role-node-list">ผู้จัดการแผนก</div>
        <div className="role-node-list">ผู้จัดการสาขา</div>
        <div
          className="role-node-edit-title"
          onClick={() => {
            // console.log(props);
            // dispatch(setTest());
          }}
        >
          อ่านได้อย่างเดียว
        </div>
        <div className="role-node-list">รองผู้จัดการ</div>
      </div>
    </div>
  );
}

export default RoleNode;
