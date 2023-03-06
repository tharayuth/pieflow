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
import "../../../css/action-styles.css";
import "../../../css/antd-custom.css";
import "../../../css/global.css";

import ButtonDynamic from "../../../diagram_items/button-dynamic/ButtonDynamic";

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
  setActionButtonStyle,
  setActionButtonIcon,
  setNodeName,
  actionNodeAddAction,
  actionNodeRemoveAction,
} from "../../../reducers/createDiagramSlice";

import { GlobalFuncontext } from "../../../utils/GlobalFuncontext";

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
import DeleteButton from "./DeleteButton";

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

function ActionNodeInfo() {
  const dispatch = useDispatch();

  const daysComboId = useId("combo-default");
  const daysComboOptions = ["hours", "days"];

  const settingItem = useSelector(getSettingItem);
  const globalFunc = useContext(GlobalFuncontext);

  const [editingStyle, setEditingStyle] = useState(false);
  const [editingName, setEditingName] = useState(false);

  const [actions, nodeIdx, node] = useSelector(
    getActionsByNodeId({ nodeId: settingItem.id })
  );

  const styles = useStyles();

  const handleChange = (e, actionIdx, label) => {
    dispatch(
      setAction({
        nodeIdx,
        actionIdx,
        newAction: { ...actions[actionIdx], [label]: e.target.value },
      })
    );
  };

  const iconComponents = (actionIdx) => {
    const iconComponentsLocal = [];
    Object.entries(iconList).forEach(([key, value]) => {
      iconComponentsLocal.push(
        <div
          style={{ margin: "1px" }}
          onClick={() => {
            dispatch(
              setActionButtonIcon({
                nodeIdx,
                actionIdx,
                icon_name: key,
              })
            );
          }}
        >
          {value}
        </div>
      );
      // return <CheckboxChecked24Regular />;
    });
    return iconComponentsLocal;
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
        {editingName ? (
          <div style={{ display: "flex", alignItems: "center" }}>
            <ThunderboltOutlined />
            <Input
              size={"small"}
              style={{
                flex: 1,
                width: "100%",
                height: 28,
              }}
              value={node?.data?.name}
              onChange={(e) => {
                dispatch(
                  setNodeName({
                    nodeIdx,
                    name: e.target.value,
                    nodeId: settingItem.id,
                  })
                );
              }}
            />
            <Button
              size="small"
              type="text"
              style={{
                background: "#13a10e",
                margin: 2,
                border: "1px solid #13a10e",
              }}
              onClick={() => setEditingName(false)}
              icon={
                <CheckCircleOutlined
                  style={{
                    // background: "#13a10e",
                    padding: 3,
                    color: "white",
                    border: "1px solid #13a10e",
                  }}
                />
              }
            />
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center" }}>
            <ThunderboltOutlined />
            <div style={{ flex: 1, marginLeft: 5 }}>{node?.data?.name}</div>
            <Button
              size="small"
              type="text"
              style={{
                // background: "#13a10e",
                margin: 2,
                border: "1px solid #115ea3",
              }}
              onClick={() => setEditingName(true)}
              icon={
                <EditOutlined
                  style={{
                    // background: "#13a10e",
                    padding: 3,
                    color: "white",
                    border: "1px solid #115ea3",
                  }}
                />
              }
            />
          </div>
        )}
      </div>
      {/* <div>
        <PrimaryButton>Hello</PrimaryButton>
        <DefaultButton>Standard</DefaultButton>
      </div> */}
      <div
        style={{
          display: "flex",
          // height: 200,
          // border: "1px solid #424242",
          // background: "#115ea3",
          // color: "white",
          fontSize: "0.9em",
          padding: 5,
        }}
      >
        <Clock24Regular /> Time : 2 days
      </div>
      <div
        style={{
          fontSize: "0.9em",
          padding: 5,
        }}
      >
        {Array.isArray(actions) &&
          actions.map((action, actionIdx) => {
            return (
              <div
                key={actionIdx}
                style={{
                  border: `2px solid ${
                    editingStyle === actionIdx ? "#71afe5" : "#E5E5E5"
                  }`,
                  borderRadius: 5,
                  padding: 10,
                  marginBottom: 10,
                  background: `${editingStyle === actionIdx ? "#ebf3fc" : ""}`,
                  // border: actionIdx == editingStyle ? "1px dashed grey" : null,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    // justifyContent: "center",
                    display: "flex",
                    fontSize: "0.9em",
                    // marginTop: 20,
                    // marginBottom: 20,
                  }}
                >
                  <ButtonDynamic
                    className={action?.styleName}
                    icon_name={action?.icon_name}
                    onClick={() => {
                      if (actionIdx !== editingStyle)
                        setEditingStyle(actionIdx);
                      else setEditingStyle(null);
                    }}
                    // icon={action?.icon_name ? iconList24[action.icon_name] : null}
                  >
                    {action.label}
                  </ButtonDynamic>
                </div>
                {/* <div className="hide-wrapper"> */}
                <div
                  className={editingStyle !== actionIdx ? "hide" : "unhide"}
                  // style={{
                  //   display: editingStyle !== actionIdx ? "none" : "",
                  //   marginTop: 20,
                  // }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      marginTop: 10,
                      marginBottom: 10,
                    }}
                  >
                    {[1, 2, 3, 4, 5, 6, 7].map((i) => {
                      return (
                        <div
                          className={`action-style${i}`}
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            width: 20,
                            height: 20,
                            borderRadius: 4,
                            cursor: "pointer",
                            // ...sty,
                          }}
                          onClick={() => {
                            dispatch(
                              setActionButtonStyle({
                                nodeIdx,
                                actionIdx,
                                styleName: `action-style${i}`,
                              })
                            );
                          }}
                        >
                          A
                        </div>
                      );
                    })}
                  </div>
                  <div
                    style={{
                      // width: "50%",
                      flexWrap: "wrap",
                      justifyContent: "center",
                      display: "flex",
                      fontSize: "1.3em",
                      marginLeft: 20,
                      marginRight: 20,
                      // marginBottom: 5,
                      // background: "yellow",
                      // height: 100,
                    }}
                  >
                    {iconComponents(actionIdx).map(
                      (iconComponent) => iconComponent
                    )}
                    {/* {(Object.entries(iconList).forEach(([key, value]) => {


                    return <CheckboxChecked24Regular />;
                  })} */}
                    {/* <CheckboxChecked24Regular />
                  <CheckmarkCircle24Regular /> */}
                  </div>
                  <div>
                    <Label size={"small"}>Label :</Label>
                    <Input
                      size={"small"}
                      style={{
                        width: "100%",
                      }}
                      value={action.label}
                      onChange={(e) => {
                        handleChange(e, actionIdx, "label");
                      }}
                    />
                  </div>
                  <div>
                    <Label size={"small"}>Info :</Label>
                    <TextArea
                      value={action.info}
                      onChange={(e) => handleChange(e, actionIdx, "info")}
                      rows={3}
                    />
                    {/* <Input
                      size={"small"}
                      style={{ width: "100%" }}
                      value={action.info}
                      onChange={(e) => handleChange(e, actionIdx, "info")}
                    /> */}
                  </div>
                </div>
                <div
                  style={{
                    // border: "1px dashed grey",
                    display: editingStyle === actionIdx ? "none" : null,
                    marginTop: "5px",
                    padding: 2,
                  }}
                >
                  {/* <span style={{ color: "blue" }}>
                    Action{actionIdx + 1} :{" "}
                  </span> */}
                  <InfoCircleOutlined style={{ marginRight: 5 }} />{" "}
                  {action?.info}
                </div>
                {/* <div style={{ height: "15px" }}></div> */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    paddingTop: 5,
                  }}
                >
                  <DeleteButton
                    size="small"
                    className="action-style4"
                    type="primary"
                    style={{ fontSize: "0.9em" }}
                    danger
                    onClick={() => {
                      dispatch(actionNodeRemoveAction({ nodeIdx, actionIdx }));
                    }}
                  />
                </div>
              </div>
            );
          })}

        <Button
          size="small"
          icon={<PlusOutlined />}
          style={{ alignItems: "center" }}
          onClick={() => {
            dispatch(actionNodeAddAction({ nodeIdx }));
            // const reactFlowInstance = useReactFlow();
          }}
        >
          Add action
        </Button>
      </div>
    </>
  );
}

export default ActionNodeInfo;
