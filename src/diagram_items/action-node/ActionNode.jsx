import { useCallback, useState, useContext } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import {} from "../../reducers/createDiagramSlice";
import "./action-node.css";
import SourceHandle from "../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

const handleStyle = { left: 10 };

function ActionNode(props) {
  const { data, isConnectable } = props;
  const onChange = useCallback((evt) => {
    // console.log(evt.target.value);
  }, []);
  const [toolbarVisible, setToolbarVisible] = useState(false);
  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);
  const globalFunc = useContext(GlobalFuncontext);

  return (
    <div
      className="action-node"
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
          height: 12,
          width: 0,
          // left: -6,
          borderRadius: 0,
          backgroundColor: "grey",
          borderColor: "grey",
        }}
      />
      {/* <div>
        <label htmlFor="text">Text:</label>
        <input id="text" name="text" onChange={onChange} className="nodrag" />
      </div> */}
      <div
        onClick={() => {
          console.log("HI");

          // dispatch(setTest());
        }}
      >
        {data?.title}
      </div>
      <SourceHandle
        type="source"
        position={Position.Right}
        id="right"
        isConnectable={isConnectable}
        style={{
          height: 12,
          width: 0,
          // right: -6,
          borderRadius: 0,
          backgroundColor: "grey",
          borderColor: "grey",
        }}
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

export default ActionNode;
