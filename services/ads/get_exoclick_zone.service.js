const { ObjectId } = require("mongoose").Types;
const exoClickZones = require("../../utils/data/exoclick_zones");
const generateCode = require("../../utils/features/code_generator");

const getExoClickZone = (ids) => {
  if (ids.length > 0) {
    ids = ids.map((id) => {
      if (id instanceof ObjectId) {
        return id.toString();
      }
      return id;
    });

    let id = ids
      .slice()
      .reverse()
      .find((e) => e.startsWith("ad-"));

    if (id) {
      let splittedId = id.split("-");
      let lastZone = splittedId[1] ? parseInt(splittedId[1]) : null;

      if (lastZone) {
        let lastZoneInd = exoClickZones.findIndex((e) => e === lastZone);
        let zone = null;

        if (lastZoneInd === exoClickZones.length - 1) {
          zone = exoClickZones[0];
        } else {
          zone = exoClickZones[lastZoneInd + 1];
        }

        const id = `ad-${zone}-${generateCode(50)}`;
        ids.push(id);

        return {
          _id: id,
          name: "zone1",
          type: "exoclick",
          status: "exoclick",
          zone,
        };
      } else {
        return defaultZone(ids);
      }
    } else {
      return defaultZone(ids);
    }
  } else {
    return defaultZone(ids);
  }
};

const defaultZone = (ids) => {
  const id = `ad-${exoClickZones[0]}-${generateCode(50)}`;
  ids.push(id);

  return {
    _id: id,
    name: "zone1",
    type: "exoclick",
    status: "exoclick",
    zone: 5497042,
  };
};

module.exports = getExoClickZone;
