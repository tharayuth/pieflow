import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { Button, Space, Input, Collapse, Popover, Popconfirm } from "antd";

import { useDispatch, useSelector } from "react-redux";
// import { DefaultButton, PrimaryButton } from "@fluentui/react";

import "reactflow/dist/style.css";
import "../../../css/reactflow.css";
import "../../../css/action-styles.css";
import "../../../css/antd-custom.css";
import "../../../css/global.css";

import ButtonDynamic from "../../../diagram_items/button-dynamic/ButtonDynamic";

import {
  setNodeName,
  actionNodeAddAction,
  actionNodeRemoveAction,
} from "../../../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";

import { Clock24Regular } from "@fluentui/react-icons";

import { CloseCircleOutlined, CheckCircleOutlined } from "@ant-design/icons";

function DeleteButton(props) {
  const { onClick } = props;
  const [open, setOpen] = useState(false);
  const [confirmLoading, setConfirmLoading] = useState(false);

  const dispatch = useDispatch();
  const showPopconfirm = () => {
    setOpen(true);
  };

  const handleOk = () => {
    onClick();
    // dispatch(actionNodeRemoveAction({ nodeIdx, actionIdx }));

    setTimeout(() => {
      setOpen(false);
      setConfirmLoading(false);
    }, 100);
  };

  const handleCancel = () => {
    setOpen(false);
  };
  return (
    <Popconfirm
      placement="bottomRight"
      title="Comfirm?"
      description="Delete this action ?"
      open={open}
      onConfirm={handleOk}
      okButtonProps={{ loading: confirmLoading }}
      onCancel={handleCancel}
    >
      <Button
        size="small"
        className="action-style4"
        type="primary"
        style={{ fontSize: "0.9em" }}
        danger
        onClick={showPopconfirm}
      >
        Delete
      </Button>
    </Popconfirm>
  );
}

export default DeleteButton;
