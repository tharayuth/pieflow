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
} from "../../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

const CalendarMonth = bundleIcon(CalendarMonthFilled, CalendarMonthRegular);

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
                  <Button icon={<CalendarMonthRegular />}>
                    {action.label}
                  </Button>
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
