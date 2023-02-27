import React from "react";
import { getBezierPath, getStraightPath, MarkerType } from "reactflow";

export default function RoleEdge(props) {
  const {
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    data,
    markerEnd,
    markerStart,
    selected,
  } = props;

  // default (bezier), straight, step and smoothstep
  const [edgePath] = getStraightPath({
    sourceX,
    sourceY,
    sourcePosition,
    targetX,
    targetY,
    targetPosition,
  });

  //   console.log(" MarkerType.ArrowClosed", markerStart);
  //   console.log("props", props);
  return (
    <>
      <path
        id={id}
        type="straight"
        style={{
          strokeDasharray: 5,
          // #98DEE6"
          stroke: props?.selected ? "blue" : "grey",
        }}
        className="react-flow__edge-path"
        d={edgePath}
        markerEnd={markerEnd}
        markerStart={markerStart}
      />
      <text>
        {/* <textPath
          href={`#${id}`}
          style={{ fontSize: 12 }}
          startOffset="50%"
          textAnchor="middle"
        >
          "aaba"
        </textPath> */}
      </text>
    </>
  );
}
