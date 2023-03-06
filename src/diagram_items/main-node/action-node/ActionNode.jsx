import { useCallback, useState, useContext } from "react";
import { Handle, Position, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { Popover } from "antd";

import ButtonDynamic from "../../button-dynamic/ButtonDynamic";

import { ThunderboltOutlined } from "@ant-design/icons";

import {
  setSettingItem,
  getActionsByNodeId,
} from "../../../reducers/createDiagramSlice";
import "./action-node.css";
import "../../../css/fluent.css";
import "../../../css/global.css";

import SourceHandle from "../../node-handle/SourceHandle";
import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";
import MainNode from "../MainNode";

const handleStyle = { left: 10 };

function ActionNode(props) {
  const { id, data, isConnectable } = props;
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
        className={`shadow8 action-node`}
        style={{
          position: "relative",
          // display: "flex",
          // background: "yellow",
          paddingTop: 5,
          paddingButtom: 5,
        }}
        onClick={() => {}}
      >
        <div
          className="node-title1"
          style={{ position: "absolute", top: -30, background: "white" }}
        >
          <ThunderboltOutlined />
          {data?.name}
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
          {/* <NodeToolbar isVisible={toolbarVisible} position={Position.Top}>
            <div style={{ position: "absolute", bottom: -13, left: 50 }}>
              <button onClick={() => globalFunc.current.selectAll(props.id)}>
                Se
              </button>
            </div>
          </NodeToolbar> */}
          <Handle
            type="target"
            id="left"
            position={Position.Left}
            isConnectable={isConnectable}
            style={
              isMouseOver
                ? {
                    height: 12,
                    width: 0,
                    // left: -6,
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
            // style={{ background: "blue" }}
          >
            {/* <div style={{ background: "blue" }}>sss</div> */}

            {data?.actions && Array(data?.actions) && data?.actions.length > 0
              ? data?.actions.map((action, actionIdx) => {
                  return (
                    <div
                      key={actionIdx}
                      style={{
                        fontSize: "0.9em",
                        padding: 5,
                      }}
                    >
                      {/* <Popover
                      placement="left"
                      trigger="hover"
                      style={{ border: "1px solid black" }}
                      // title={"text"}
                      content={<div>{action?.info}</div>}
                      // trigger="click"
                    > */}
                      <ButtonDynamic
                        className={action?.styleName}
                        size="small"
                        icon_name={action?.icon_name}
                      >
                        {action.label}
                      </ButtonDynamic>
                      {/* </Popover> */}
                      {/* <Button
                        className={action?.styleName}
                        size={"small"}
                        icon={<CalendarMonthRegular />}
                      >
                        {action.label}
                      </Button> */}
                    </div>
                  );
                })
              : data?.title}
          </div>

          <SourceHandle
            type="source"
            position={Position.Right}
            id="right"
            isConnectable={isConnectable}
            style={
              isMouseOver
                ? {
                    height: 12,
                    width: 0,
                    // right: -6,
                    borderRadius: 0,
                    backgroundColor: "#0f548c",
                    border: "1px solid #0f548c",
                    borderColor: "#0f548c",
                  }
                : { background: "none", border: "none" }
            }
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
            style={isMouseOver ? {} : { background: "none", border: "none" }}
            type="source"
            position={Position.Bottom}
            isConnectable={isConnectable}
            id="bottom"
          />
        </div>
      </div>
    </MainNode>
  );
}

export default ActionNode;
