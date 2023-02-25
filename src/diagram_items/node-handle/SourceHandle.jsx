import { useCallback, useEffect } from "react";
import { Handle, Position, useReactFlow } from "reactflow";
import { useDispatch, useSelector } from "react-redux";

import {} from "../../reducers/createDiagramSlice";
// import "./state-node.css";

const handleStyle = { left: 10 };

const testActionNode = {
  id: "node-99",
  // type: "ActionNode",
  // position: { x: 400, y: 100 },
  // data: {
  //   value: 123,
  //   title: "บันทึก",
  // },
};

function SourceHandle(props) {
  const { data, isConnectable, style, nodeId, nodeType } = props;

  const reactFlowInstance = useReactFlow();

  const onChange = useCallback((evt) => {
    // console.log(evt.target.value);
  }, []);

  const dispatch = useDispatch();
  // const selectingTab = useSelector(getSelectingTab);
  // const needSave = useSelector(getNeedSave);

  // useEffect(() => {
  //   console.log("props?.selected", props?.selected);
  // }, [props]);

  const newNode = async () => {
    const newNodeID = "node-" + crypto.randomUUID();

    let nodeProps = {
      ...testActionNode,
      id: newNodeID,
      type: nodeType === "StateNode" ? "ActionNode" : "StateNode",
      position: {
        x: props.xPos + reactFlowInstance.getNode(nodeId).width + 80,
        y: props.yPos + reactFlowInstance.getNode(nodeId).height - 44,
      },

      data: {
        // value: 123,
        title: nodeType === "StateNode" ? "Action" : "State",
        status: nodeType && {
          text: "status",
          style: {
            position: "absolute",
            bottom: -30,
            border: "1px dashed gray",
            backgroundColor: "white",
            fontSize: "0.8em",
            color: "black",
            paddingLeft: 5,
            paddingRight: 5,
          },
        },
      },
    };

    await reactFlowInstance.addNodes(nodeProps);

    // console.log("nodeId", nodeId);
    reactFlowInstance.addEdges({
      id: "node-" + crypto.randomUUID(),
      source: nodeId,
      sourceHandle: "right",
      target: newNodeID,
      targetHandle: "left",
      // label: "to the",
      // type: "step",
    });
    // d.target.getAttribute("data-nodeid")
    // console.log(reactFlowInstance.getNode(nodeId), props);
  };

  return (
    <Handle
      type="source"
      position={Position.Right}
      id="right"
      isConnectable={isConnectable}
      style={style}
      onClick={async (d) => {
        newNode();
      }}
    />
  );
}

export default SourceHandle;
