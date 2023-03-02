import { useCallback, useState, useContext } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

// import {
//   bundleIcon,
//   CalendarMonthFilled,
//   CalendarMonthRegular,
// } from "@fluentui/react-icons";
// import {
//   makeStyles,
//   shorthands,
//   useId,
//   Input,
//   Label,
//   Button,
// } from "@fluentui/react-components";

import { Popover } from "antd";

import ButtonDynamic from "../button-dynamic/ButtonDynamic";

import {
  setSettingItem,
  getActionsByNodeId,
} from "../../reducers/createDiagramSlice";
import "./action-node.css";
import "../../css/fluent.css";

import SourceHandle from "../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

const handleStyle = { left: 10 };

function ActionNode(props) {
  const { id, data, isConnectable } = props;
  const onChange = useCallback((evt) => {}, []);
  const [toolbarVisible, setToolbarVisible] = useState(false);
  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);
  const globalFunc = useContext(GlobalFuncontext);

  const [actions, nodeIdx] = useSelector(
    getActionsByNodeId({ nodeId: props.id })
  );

  return (
    <div
      className={`${
        props?.selected ? "node-selected" : ""
      } shadow8 action-node`}
      style={{
        // display: "flex",
        // background: "yellow",
        padding: 0,
      }}
      onMouseEnter={() => setToolbarVisible(true)}
      onMouseLeave={() => setToolbarVisible(false)}
      onClick={() => {
        console.log("CLICK : ", "ActionNode", id);
      }}
    >
      <div
        style={{
          display: "flex",
          // background: "black",
          border: "1px solid black",
        }}
      >
        sss
      </div>
      <div
        style={{
          display: "flex",
          // backgroundColor: "yellow",
          justifyContent: "center",
          alignItems: "center",
          paddingLeft: 10,
          paddingRight: 10,
        }}
      >
        <NodeToolbar isVisible={toolbarVisible} position={Position.Top}>
          <div style={{ position: "absolute", bottom: -13, left: 50 }}>
            <button onClick={() => globalFunc.current.selectAll(props.id)}>
              Se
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
          // style={{ background: "blue" }}
        >
          {/* <div style={{ background: "blue" }}>sss</div> */}
          {data?.actions && Array(data?.actions) && data?.actions.length > 0
            ? actions.map((action, actionIdx) => {
                return (
                  <>
                    <div
                      style={{
                        fontSize: "0.9em",
                        padding: 5,
                      }}
                    >
                      <Popover
                        placement="left"
                        trigger="hover"
                        style={{ border: "1px solid black" }}
                        // title={"text"}
                        content={<div>{action?.info}</div>}
                        // trigger="click"
                      >
                        <ButtonDynamic
                          className={action?.styleName}
                          size="small"
                          iconName={action?.iconName}
                        >
                          {action.label}
                        </ButtonDynamic>
                      </Popover>
                      {/* <Button
                        className={action?.styleName}
                        size={"small"}
                        icon={<CalendarMonthRegular />}
                      >
                        {action.label}
                      </Button> */}
                    </div>
                  </>
                );
              })
            : data?.title}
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
            backgroundColor: "#0f548c",
            border: "1px solid #0f548c",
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
      </div>
    </div>
  );
}

export default ActionNode;
