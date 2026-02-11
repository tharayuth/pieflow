const service_name = "revision";

const showError = (e) => {
  console.log("Error:", e);
};

export default (client) => {
  const create = (data) => {
    console.log("revision.js create");
    try {
      return client.service(service_name).create(data);
    } catch (e) {
      showError(e);
      return { e };
    }
  };

  const update = (id, data) => {
    console.log("revision.js update", id, data);
    try {
      return client.service(service_name).update(id, data);
    } catch (e) {
      showError(e);
      return { e };
    }
  };

  const getLatest = (workflowId) => {
    try {
      return client.service(service_name).find({
        query: {
          workflowId,
          $sort: { createdAt: -1 },
          $limit: 1,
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
    getLatest,
  };
};
