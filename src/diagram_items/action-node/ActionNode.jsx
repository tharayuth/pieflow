import { useCallback } from "react";
import { Handle, Position } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import {} from "../../reducers/createDiagramSlice";
import "./action-node.css";
import SourceHandle from "../node-handle/SourceHandle";

const handleStyle = { left: 10 };

function ActionNode(props) {
  const { data, isConnectable } = props;
  const onChange = useCallback((evt) => {
    // console.log(evt.target.value);
  }, []);

  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);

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
    >
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        style={{
          height: 12,
          width: 0,
          left: -6,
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
        id="b"
        isConnectable={isConnectable}
        style={{
          height: 12,
          width: 0,
          right: -6,
          borderRadius: 0,
          backgroundColor: "grey",
          borderColor: "grey",
        }}
        nodeId={props.id}
        nodeType={props.type}
        xPos={props.xPos}
        yPos={props.yPos}
      />
    </div>
  );
}

export default ActionNode;
