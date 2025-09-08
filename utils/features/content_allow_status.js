const contentAllowStatus = (profileId, userId) => {
  let status = ["validated"];
  if (profileId === userId) {
    status.push("private");
    status.push("waiting-for-upload");
    status.push("waiting-for-process");
    status.push("processing");

    if (process.env.NODE_ENV === "development") {
      status.push("test");
    }
  }

  return status;
};

module.exports = contentAllowStatus;
