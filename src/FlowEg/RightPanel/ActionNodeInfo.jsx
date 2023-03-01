import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  bundleIcon,
  CalendarMonthFilled,
  CalendarMonthRegular,
} from "@fluentui/react-icons";
import {
  makeStyles,
  shorthands,
  useId,
  Input,
  Label,
  Button,
  Divider,
} from "@fluentui/react-components";

import "reactflow/dist/style.css";
import "../../css/reactflow.css";
import "../../css/action-styles.css";

import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";

import {
  setNodes,
  getNodes,
  setEdges,
  getEdges,
  setFlowInstance,
  copyNodeToClipboard,
  pasteNodeFromClipboard,
  toggleRightPanel,
  getIsShowRightPanel,
  getSettingItem,
  getActionsByNodeId,
  setAction,
  setActionButtonStyle,
} from "../../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

const CalendarMonth = bundleIcon(CalendarMonthFilled, CalendarMonthRegular);

const buttonStyles = [
  { border: "1px solid #d1d1d1" },
  { border: "1px solid #252525", background: "#252525", color: "white" },
  {
    border: "1px solid #0f6cbd",
    background: "#0f6cbd",
    color: "white",
  },
  { border: "1px solid #da3b01", background: "#da3b01", color: "white" },
  { border: "1px solid #0f7c0f", background: "#0f7c0f", color: "white" },
  { border: "1px solid #fde300", background: "#fde300", color: "black" },
  { border: "1px solid #ff8c00", background: "#ff8c00", color: "black" },
];

function ActionNodeInfo() {
  const dispatch = useDispatch();

  const settingItem = useSelector(getSettingItem);
  const globalFunc = useContext(GlobalFuncontext);

  const [actions, nodeIdx] = useSelector(
    getActionsByNodeId({ nodeId: settingItem.id })
  );

  const inputId = useId("input");

  const handleChange = (e, value, actionIdx, label) => {
    console.log("value", value);
    dispatch(
      setAction({
        nodeIdx,
        actionIdx,
        newAction: { ...actions[actionIdx], [label]: value.value },
      })
    );
  };

  return (
    <>
      <div
        style={{
          // width: "100%",
          border: "1px solid #424242",
          background: "#115ea3",
          color: "white",
          fontSize: "0.9em",
          padding: 5,
        }}
      >
        Action Node
      </div>
      <div
        style={{
          // height: 200,
          border: "1px solid #424242",
          // background: "#115ea3",
          // color: "white",
          fontSize: "0.9em",
          padding: 5,
        }}
      >
        {Array.isArray(actions) &&
          actions.map((action, actionIdx) => {
            return (
              <>
                <Divider>{`Action  ${actionIdx + 1}`}</Divider>
                <div
                  style={{
                    fontSize: "0.9em",
                    padding: 5,
                  }}
                >
                  <Button
                    style={{ ...action?.style }}
                    icon={<CalendarMonthRegular />}
                  >
                    {action.label}
                  </Button>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  {buttonStyles.map((sty) => {
                    return (
                      <div
                        className="action-style1 action-style1:hover"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          width: 20,
                          height: 20,
                          borderRadius: 4,
                          cursor: "pointer",
                          // ...sty,
                        }}
                        onClick={() => {
                          dispatch(
                            setActionButtonStyle({
                              nodeIdx,
                              actionIdx,
                              newActionButtonStyle: sty,
                            })
                          );
                        }}
                      >
                        A
                      </div>
                    );
                  })}
                </div>
                <div>
                  <Label size={"small"}>Label :</Label>
                  <Input
                    size={"small"}
                    style={{ width: "100%" }}
                    value={action.label}
                    onChange={(e, value) =>
                      handleChange(e, value, actionIdx, "label")
                    }
                  />
                </div>
                <div>
                  <Label size={"small"}>Info :</Label>
                  <Input
                    size={"small"}
                    style={{ width: "100%" }}
                    value={action.info}
                    onChange={(e, value) =>
                      handleChange(e, value, actionIdx, "info")
                    }
                  />
                </div>

                <div style={{ height: "20px" }}></div>
              </>
            );
          })}
      </div>
    </>
  );
}

export default ActionNodeInfo;
