const {
  analFuckCatId,
  bigCockCatId,
  bbcCatId,
  bigWhiteCockCatId,
  hardAnalFuckCatId,
  atTheGymCatId,
  atTheBeachCatId,
  bigTitsCatId,
  metisManCatId,
  blackBiracialManCatId,
  blackBiracialWomanCatId,
  blackManCatId,
  blowjobCatId,
  deepthroatCatId,
  cowgirlCatId,
  creamyPussyCatId,
  wetPussyCatId,
  cumshotCatId,
  cumshotWomanAssCatId,
  cumshotWomanBackCatId,
  facialCatId,
  cumshotWomanBellyCatId,
  cumshotWomanHandsCatId,
  cumshotWomanMouthCatId,
  cumshotWomanPussyCatId,
  cumshotWomanTitsCatId,
  exhibitionCatId,
  footFetishCatId,
  footJobCatId,
  fuckCatId,
  hardFuckCatId,
  inTheBathroomCatId,
  inTheCarCatId,
  inTheWoodCatId,
  inTheParkCatId,
  legsUpMissionaryCatId,
  metisWomanCatId,
  missionaryCatId,
  onTheStairsCatId,
  publicCatId,
  smallTitsCatId,
  straightCatId,
  titsCatId,
  swimmingPoolCatId,
  titsLickingCatId,
  titWankCatId,
  underTheShowerCatId,
  whiteManCatId,
  pawgCatId,
  bigAssWomanCatId,
  womanDildoCatId,
  womanMasturbationCatId,
} = require("./category_ids");

const autoAddCategory = (categories) => {
  let convergeToCumshot = [
    cumshotWomanAssCatId,
    cumshotWomanBellyCatId,
    facialCatId,
    cumshotWomanMouthCatId,
    cumshotWomanPussyCatId,
    cumshotWomanBackCatId,
    cumshotWomanTitsCatId,
    cumshotWomanHandsCatId,
  ];

  let convergeToExhibition = [
    swimmingPoolCatId,
    inTheParkCatId,
    onTheStairsCatId,
    inTheCarCatId,
    inTheWoodCatId,
    atTheBeachCatId,
  ];

  let convergeToPublic = [...convergeToExhibition, atTheGymCatId];

  let convergeToStraight = [titWankCatId];

  let convergeToTits = [
    smallTitsCatId,
    bigTitsCatId,
    cumshotWomanTitsCatId,
    titWankCatId,
    titsLickingCatId,
  ];

  let convergeToBigCock = [bbcCatId, bigWhiteCockCatId];

  if (categories.includes(underTheShowerCatId)) {
    categories.push(inTheBathroomCatId);
  }

  if (categories.includes(footJobCatId)) {
    categories.push(footFetishCatId);
  }

  if (categories.includes(creamyPussyCatId)) {
    categories.push(wetPussyCatId);
  }

  if (categories.includes(bigWhiteCockCatId)) {
    categories.push(whiteManCatId);
  }

  if (categories.includes(hardAnalFuckCatId)) {
    categories.push(analFuckCatId);
  }

  if (categories.includes(bbcCatId)) {
    categories.push(blackManCatId);
  }

  if (categories.includes(deepthroatCatId)) {
    categories.push(blowjobCatId);
  }

  if (categories.includes(blackBiracialManCatId)) {
    categories.push(metisManCatId);
  }

  if (categories.includes(blackBiracialWomanCatId)) {
    categories.push(metisWomanCatId);
  }

  if (categories.includes(pawgCatId)) {
    categories.push(bigAssWomanCatId);
  }

  if (categories.includes(womanDildoCatId)) {
    categories.push(womanMasturbationCatId);
  }

  convergeToCumshot.forEach((cat) => {
    if (categories.includes(cat)) {
      categories.push(cumshotCatId);
    }
  });

  convergeToPublic.forEach((cat) => {
    if (categories.includes(cat)) {
      categories.push(publicCatId);
    }
  });

  convergeToExhibition.forEach((cat) => {
    if (categories.includes(cat)) {
      categories.push(exhibitionCatId);
    }
  });

  convergeToStraight.forEach((cat) => {
    if (categories.includes(cat)) {
      categories.push(straightCatId);
    }
  });

  convergeToTits.forEach((cat) => {
    if (categories.includes(cat)) {
      categories.push(titsCatId);
    }
  });

  convergeToBigCock.forEach((cat) => {
    if (categories.includes(cat)) {
      categories.push(bigCockCatId);
    }
  });

  return Array.from(new Set(categories));
};

module.exports = autoAddCategory;
