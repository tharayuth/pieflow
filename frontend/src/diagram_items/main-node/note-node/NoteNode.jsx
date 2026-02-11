import { useCallback, useEffect, useState, useContext } from "react";
import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import { setSettingItem } from "../../../reducers/createDiagramSlice";
import "./note-node.css";
// import "../../../css/fluent.css";
import "../../../css/state-styles.css";

import SourceHandle from "../../node-handle/SourceHandle";
import MainNode from "../MainNode";

function NoteNode(props) {
  const { data, isConnectable, id } = props;
  // const nodeId = useNodeId();

  const reactFlowInstance = useReactFlow();
  const [toolbarVisible, setToolbarVisible] = useState(false);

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
        className={`shadow8 note-node`}
        style={{
          display: "flex",
          // backgroundColor: "yellow",
          justifyContent: "center",
          alignItems: "center",
          paddingLeft: 10,
          paddingRight: 10,
        }}
      >
        this is note
      </div>
    </MainNode>
  );
}

export default NoteNode;
