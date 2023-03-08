import { useEffect, useMemo } from "react";
import { useState, useCallback, useRef, useContext } from "react";

import { Button, Space, Input, Collapse, Popover } from "antd";

import { Handle, Position, useReactFlow, NodeToolbar } from "reactflow";

import { useDispatch, useSelector } from "react-redux";
// import { DefaultButton, PrimaryButton } from "@fluentui/react";

import {
  makeStyles,
  shorthands,
  Combobox,
  // ComboboxProps,
  Option,
  useId,
  // Input,
  Label,
  // Button,
  Divider,
} from "@fluentui/react-components";

import "reactflow/dist/style.css";
import "../../../css/reactflow.css";
import "../../../css/state-styles.css";
import "../../../css/antd-custom.css";
import "../../../css/global.css";

import ButtonDynamic from "../../../diagram_items/button-dynamic/ButtonDynamic";

import {
  getSettingItem,
  setActionButtonStyle,
  setNodeDataByIdx,
} from "../../../reducers/createDiagramSlice";

import { Clock24Regular } from "@fluentui/react-icons";

import {
  CloseCircleOutlined,
  CheckCircleOutlined,
  MenuOutlined,
  InfoCircleOutlined,
  ThunderboltOutlined,
  EditOutlined,
  PlusOutlined,
} from "@ant-design/icons";

const { Panel } = Collapse;
const { TextArea } = Input;

const iconList = {
  CloseCircleOutlined: <CloseCircleOutlined />,
  CheckCircleOutlined: <CheckCircleOutlined />,
};

const useStyles = makeStyles({
  root: {
    // Stack the label above the field with a gap
    display: "grid",
    gridTemplateRows: "repeat(1fr)",
    justifyItems: "start",
    ...shorthands.gap("2px"),
    maxWidth: "50px",
    // height: "500px",
    width: "50px",
  },
  combo: { width: "50px", maxWidth: "50px" },
});

function ColorSelect({ nodeIdx, node }) {
  const dispatch = useDispatch();

  const settingItem = useSelector(getSettingItem);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        flexWrap: "wrap",
        // overflow: "auto",
        // lineBreak: "auto",
        marginTop: 0,
        marginBottom: 5,
      }}
    >
      {[1, 2, 3, 4, 5, 6, 7].map((i) => {
        return (
          <div
            className={`state-style${i}`}
            style={{
              display: "flex",
              justifyContent: "center",
              //   width: 20,
              height: 18,
              paddingTop: 0,
              paddingLeft: 7,
              paddingRight: 7,
              //   fontSize: "0.8em",
              cursor: "pointer",
              marginRight: 5,
              //   borderStyle: "dashed",
              // ...sty,
            }}
            onClick={() => {
              let data = { ...node.data };

              data = {
                ...data,
                status: { ...data.status, styleName: `state-style${i}` },
              };

              dispatch(setNodeDataByIdx({ nodeIdx, data }));
            }}
          >
            A
          </div>
        );
      })}
    </div>
  );
}

export default ColorSelect;
