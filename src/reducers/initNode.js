export const ActionNodeInit = (id, x, y) => {
  return {
    id: "node-action-" + id,
    type: "ActionNode",
    position: { x, y },
    data: {
      title: "Action",
      name: "Action",
      actions: [
        {
          type: "button",
          label: "Approve",
          styleName: "action-style3",
          info: "อนุมัติ",
        },
        {
          type: "button",
          label: "Not Approve",
          info: "ไม่อนุมัติ",
          styleName: "action-style4",
          icon_name: null,
        },
      ],
    },
  };
};

export const ActionSubNodeInit = (parent) => {
  return {
    id: "node-action-subnode" + crypto.randomUUID(),
    type: "SubNode",
    position: { x: 100, y: 200 },
    data: {
      subNodeType: "action-name",
      title: "บันทึก",
      parent: parent,
      name: "ActionSubNode",
    },
  };
};
