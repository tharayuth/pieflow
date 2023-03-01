import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { useDispatch, useSelector } from "react-redux";

// import { Button, Divider } from "@fluentui/react-components";
import { Button, Space } from "antd";

import "reactflow/dist/style.css";
import "../../css/reactflow.css";
import "../../css/action-styles.css";
import "../../css/antd-custom.css";

import { CloseCircleOutlined, CheckCircleOutlined } from "@ant-design/icons";

const iconList = {
  CloseCircleOutlined: <CloseCircleOutlined />,
  CheckCircleOutlined: <CheckCircleOutlined />,
};

function ButtonDynamic(props) {
  const dispatch = useDispatch();
  const icon = props?.iconName
    ? props?.size === "small"
      ? iconList[props.iconName]
      : iconList[props.iconName]
    : null;

  return (
    <Button {...props} icon={icon}>
      {/* {console.log("action.iconName", action.iconName)} */}
      {/* {action.label} */}
    </Button>
  );
}

export default ButtonDynamic;
