import { useCallback, useEffect, useState, useContext } from "react";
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

import { setSettingItem } from "../../reducers/createDiagramSlice";
import "./state-node.css";
import "../../css/fluent.css";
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
  const { data, isConnectable, id } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

  const globalFunc = useContext(GlobalFuncontext);

  const onChange = useCallback((evt) => {}, []);

  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);

  // useEffect(() => {
  //
  // }, [props]);

  return (
    <div
      className={`${props?.selected ? "node-selected" : ""} shadow8 state-node`}
      style={{
        display: "flex",
        // backgroundColor: "yellow",
        justifyContent: "center",
        alignItems: "center",
        paddingLeft: 10,
        paddingRight: 10,
      }}
      onClick={() => {
        console.log("CLICK : ", "StateNode", id);
        // dispatch(setSettingItem({ itemProps: props }));
      }}
      onMouseEnter={() => setToolbarVisible(true)}
      onMouseLeave={() => setToolbarVisible(false)}
    >
      {" "}
      <FluentProvider theme={teamsLightTheme}>
        <NodeToolbar isVisible={toolbarVisible} position={Position.Top}>
          <div style={{ position: "absolute", bottom: -13 }}>
            {/* <button onClick={() => globalFunc.current.selectAll(props.id)}>
            select
          </button> */}
            <Toolbar
              aria-label="with Tooltip"
              {...props}
              size="small"
              style={
                {
                  // border: "2px solid black",
                  // borderRadius: "8px",
                }
              }
            >
              <Tooltip
                content="เลือก sub ทั้งหมด"
                relationship="description"
                withArrow
              >
                <ToolbarButton
                  appearance="primary"
                  aria-label="Highlight"
                  icon={<TextBold24Regular />}
                  onClick={() => globalFunc.current.selectAll(props.id)}
                />
              </Tooltip>

              <Tooltip
                content="เลือก sub ทั้งหมด"
                relationship="description"
                withArrow
              >
                <ToolbarButton
                  appearance="primary"
                  aria-label="Highlight"
                  icon={<TextBold24Regular />}
                  onClick={() => globalFunc.current.selectAll(props.id)}
                />
              </Tooltip>
            </Toolbar>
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
            backgroundColor: "#0f548c",
            borderColor: "#0f548c",
          }}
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
          style={{
            height: 30,
            borderRadius: 0,
            border: "1px solid #0f548c",
            backgroundColor: "#0f548c",
            borderColor: "#0f548c",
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
      </FluentProvider>
    </div>
  );
}

export default StateNode;
