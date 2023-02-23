import { useCallback } from "react";
import { Handle, Position } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import {} from "../../reducers/createDiagramSlice";
import "./state-node.css";

const handleStyle = { left: 10 };

function StateNode({ data, isConnectable }) {
  const onChange = useCallback((evt) => {
    // console.log(evt.target.value);
  }, []);

  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);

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
      }}
    >
      <Handle
        type="target"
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
          console.log("HI");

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
              bottom: -15,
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
      <Handle
        type="source"
        position={Position.Right}
        id="b"
        isConnectable={isConnectable}
        style={{ height: 30, borderRadius: 0, backgroundColor: "grey" }}
      />
    </div>
  );
}

export default StateNode;
