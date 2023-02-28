import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { useDispatch, useSelector } from "react-redux";

import {
  bundleIcon,
  CalendarMonthFilled,
  CalendarMonthRegular,
} from "@fluentui/react-icons";
import { makeStyles, Button } from "@fluentui/react-components";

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
} from "../../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../../utils/GlobalFuncontext";

const CalendarMonth = bundleIcon(CalendarMonthFilled, CalendarMonthRegular);

function ActionNodeInfo() {
  const dispatch = useDispatch();

  const settingItem = useSelector(getSettingItem);
  const globalFunc = useContext(GlobalFuncontext);

  const isShowRightPanel = useSelector(getIsShowRightPanel);

  return (
    <>
      <div
        style={{
          width: "100%",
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
          // width: "100%",
          height: 200,
          border: "1px solid #424242",
          // background: "#115ea3",
          // color: "white",
          fontSize: "0.9em",
          padding: 5,
        }}
      >
        <div
          style={{
            // width: "100%",
            // height: 200,
            border: "1px solid #424242",
            // background: "#115ea3",
            // color: "white",
            fontSize: "0.9em",
            padding: 5,
          }}
        >
          <Button icon={<CalendarMonthRegular />}>Default</Button>
        </div>
      </div>
    </>
  );
}

export default ActionNodeInfo;
