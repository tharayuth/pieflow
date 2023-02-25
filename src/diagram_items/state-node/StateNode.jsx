import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import {} from "../../reducers/createDiagramSlice";
import "./state-node.css";
import SourceHandle from "../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

const handleStyle = { left: 10 };

const testActionNode = {
  id: "node-99",
  type: "ActionNode",
  // position: { x: 400, y: 100 },
  data: {
    value: 123,
    title: "บันทึก",
  },
};

function StateNode(props) {
  const { data, isConnectable } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {
    // console.log(evt.target.value);
  }, []);

  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);

  // useEffect(() => {
  //   console.log("props?.selected", props?.selected);
  // }, [props]);

  return (
    <div
      className="state-node"
      style={{
        display: "flex",
        // backgroundColor: "yellow",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: 10,
        paddingRight: 10,
        borderColor: props?.selected ? "#98DEE6" : null,
      }}
      onMouseEnter={() => setToolbarVisible(true)}
      onMouseLeave={() => setToolbarVisible(false)}
    >
      <NodeToolbar isVisible={toolbarVisible} position={Position.Top}>
        <div style={{ position: "absolute", bottom: -13 }}>
          <button onClick={() => globalFunc.current.selectAll(props.id)}>
            select
          </button>
        </div>
      </NodeToolbar>
      <Handle
        type="target"
        id="left"
        position={Position.Left}
        isConnectable={isConnectable}
        style={{
          height: 30,
          borderRadius: 0,
          backgroundColor: "grey",
          borderColor: "white",
        }}
      />
      {/* <div>
        <label htmlFor="text">Text:</label>
        <input id="text" name="text" onChange={onChange} className="nodrag" />
      </div> */}
      <div
        onClick={() => {
          // console.log(props);
          // dispatch(setTest());
        }}
      >
        {data?.title}
      </div>
      {data?.status?.text && (
        <div
          style={
            data?.status?.style || {
              position: "absolute",
              bottom: -30,
              border: "1px solid green",
              backgroundColor: "white",
              fontSize: "0.8em",
              // color: "green",
              paddingLeft: 5,
              paddingRight: 5,
            }
          }
        >
          {data?.status?.text}
        </div>
      )}
      <SourceHandle
        type="source"
        position={Position.Right}
        // id="right"
        isConnectable={isConnectable}
        style={{ height: 30, borderRadius: 0, backgroundColor: "grey" }}
        nodeId={props.id}
        nodeType={props.type}
        xPos={props.xPos}
        yPos={props.yPos}
      />

      <Handle
        type="source"
        position={Position.Top}
        isConnectable={isConnectable}
        id="top"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={isConnectable}
        id="bottom"
      />
    </div>
  );
}

export default StateNode;
