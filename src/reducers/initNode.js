export const ActionInit = (id) => {
  return {
    id,
    type: "button",
    label: "Action",
    styleName: "action-style1",
    info: "Action",
  };
};

export const ActionNodeInit = (id, x, y) => {
  return {
    id,
    type: "ActionNode",
    position: { x, y },
    data: {
      title: "Action",
      name: "Action",
      actions: [
        ActionInit("action-" + crypto.randomUUID()),
        // {
        //   type: "button",
        //   label: "Approve",
        //   styleName: "action-style3",
        //   info: "อนุมัติ",
        // },
        // {
        //   type: "button",
        //   label: "Not Approve",
        //   info: "ไม่อนุมัติ",
        //   styleName: "action-style4",
        //   icon_name: null,
        // },
      ],
    },
  };
};

export const ActionSubNodeInit = (id, parent, x, y) => {
  return {
    id,
    type: "SubNode",
    position: { x, y },
    data: {
      subNodeType: "action-name",
      title: "name",
      parent: parent,
      name: "name",
    },
  };
};

export const StateNodeInit = (id, x, y) => {
  return {
    id,
    type: "StateNode",
    position: { x, y },
    data: {
      value: 123,
      title: "กรอกแบบฟอร์ม",
      status: {
        text: "state text",
        // style: {
        //   position: "absolute",
        //   bottom: -30,
        //   border: "1px dashed gray",
        //   backgroundColor: "white",
        //   fontSize: "0.8em",
        //   color: "black",
        //   paddingLeft: 5,
        //   paddingRight: 5,
        // },
        styleName: "state-style1",
      },
    },
  };
};
