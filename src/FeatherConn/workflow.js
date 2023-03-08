const service_name = "workflow";

const showError = (e) => {
  console.log("Error:", e);
};

export default (client) => {
  const create = (data) => {
    console.log("workflow.js create");
    try {
      return client.service(service_name).create(data);
    } catch (e) {
      showError(e);
      return { e };
    }
  };

  const update = (id, data) => {
    console.log("workflow.js update", id, data);
    try {
      return client.service(service_name).update(id, data);
    } catch (e) {
      showError(e);
      return { e };
    }
  };

  const getList10 = (data) => {
    try {
      return client.service(service_name).find({
        query: {
          $sort: { createdAt: -1 },
          $limit: 10,
        },
      });
    } catch (e) {
      showError(e);
      return { e };
    }
  };

  return {
    create,
    update,
    getList10,
  };
};
