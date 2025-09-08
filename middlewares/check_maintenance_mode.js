const checkMaintenanceMode = (req, res, next) => {
  if (process.env.MAINTENANCE_MODE === "on") {
    res
      .status(503)
      .json({ maintenanceOn: true, msg: "The website is under maintenance." });
  } else {
    next();
  }
};

module.exports = checkMaintenanceMode;
