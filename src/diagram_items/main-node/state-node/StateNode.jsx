import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { setSettingItem } from "../../../reducers/createDiagramSlice";
import "./state-node.css";
import "../../../css/fluent.css";
import SourceHandle from "../../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";
import MainNode from "../MainNode";

function StateNode(props) {
  const { data, isConnectable, id } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {}, []);

  const dispatch = useDispatch();

  const [isMouseOver, setIsMouseOver] = useState(false);

  return (
    <MainNode id={id} data={data} setIsMouseOver={setIsMouseOver}>
      <div
        className={`${
          props?.selected ? "node-selected" : ""
        } shadow8 state-node`}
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
          id="left"
          position={Position.Left}
          isConnectable={isConnectable}
          style={
            isMouseOver
              ? {
                  height: 30,
                  borderRadius: 0,
                  backgroundColor: "#0f548c",
                  borderColor: "#0f548c",
                }
              : { background: "none", border: "none" }
          }
        />
        {/* <div>
        <label htmlFor="text">Text:</label>
        <input id="text" name="text" onChange={onChange} className="nodrag" />
      </div> */}
        <div
          onClick={() => {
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
          style={
            isMouseOver
              ? {
                  height: 30,
                  borderRadius: 0,
                  border: "1px solid #0f548c",
                  backgroundColor: "#0f548c",
                  borderColor: "#0f548c",
                }
              : { background: "none", border: "none" }
          }
          // style={}
          nodeId={props.id}
          nodeType={props.type}
          xPos={props.xPos}
          yPos={props.yPos}
        />

        <Handle
          type="source"
          style={isMouseOver ? {} : { background: "none", border: "none" }}
          position={Position.Top}
          isConnectable={isConnectable}
          id="top"
        />
        <Handle
          type="source"
          style={isMouseOver ? {} : { background: "none", border: "none" }}
          position={Position.Bottom}
          isConnectable={isConnectable}
          id="bottom"
        />
      </div>
    </MainNode>
  );
}

export default StateNode;
