import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { setSettingItem } from "../../../reducers/createDiagramSlice";
import "./state-node.css";
// import "../../../css/fluent.css";
import "../../../css/state-styles.css";

import SourceHandle from "../../node-handle/SourceHandle";
import MainNode from "../MainNode";

function StateText({ data }) {
  const dispatch = useDispatch();

  return (
    <div
      className={`${data?.status?.styleName}`}
      style={
        {
          // position: "absolute",
          // bottom: -30,
          // paddingLeft: 5,
          // paddingRight: 5,
        }
      }
    >
      {data?.status?.text}
    </div>
  );
}

export default StateText;
