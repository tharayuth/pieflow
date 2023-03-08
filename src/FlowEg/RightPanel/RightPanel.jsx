import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { useDispatch, useSelector } from "react-redux";
import "reactflow/dist/style.css";

import "../../css/reactflow.css";

import { FluentProvider, teamsLightTheme } from "@fluentui/react-components";
import { Button } from "@fluentui/react-components";

import ActionNodeInfo from "./ActionNodeInfo/ActionNodeInfo";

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
import StateNodeInfo from "./StateNodeInfojsx/StateNodeInfo";

function RightPanel() {
  const dispatch = useDispatch();

  const settingItem = useSelector(getSettingItem);

  const isShowRightPanel = useSelector(getIsShowRightPanel);

  useEffect(() => {
    if (settingItem?.id) {
      dispatch(toggleRightPanel({ force: true }));
    } else {
      // dispatch(toggleRightPanel({ force: false }));
    }
  }, [settingItem]);

  return (
    <div
      style={{ position: "relative" }}
      className={`${
        isShowRightPanel ? "flow-right-panel" : "flow-right-panel-hidden"
      }`}
    >
      <div style={{ position: "absolute", left: -53 }}>
        <button
          onClick={() => {
            dispatch(toggleRightPanel());
          }}
        >
          Panel
        </button>
      </div>
      {isShowRightPanel && (
        <div style={{ height: "100%", width: "100%" }}>
          {settingItem?.type === "ActionNode" ? (
            <ActionNodeInfo />
          ) : settingItem?.type === "StateNode" ? (
            <StateNodeInfo />
          ) : (
            settingItem?.id
          )}
        </div>
      )}
    </div>
  );
}

export default RightPanel;
