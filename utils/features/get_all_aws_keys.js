const getAllAWSKeys = ({ user, contents, content }) => {
  let awsKeys = [];

  if (user) {
    awsKeys = [user?.avatar?.path, user?.avatar?.tmpPath];
  }

  if (contents && contents.length > 0) {
    contents.forEach((e) => {
      awsKeys = [...awsKeys, ...getThumbnailsKeys(e.thumbnails)];
      if (e.videoPath) {
        awsKeys.push(e.videoPath);
      }
      if (e.tmpVideoPath) {
        awsKeys.push(e.tmpVideoPath);
      }
    });
  }

  if (content) {
    if (content.videoPath) {
      awsKeys.push(content.videoPath);
    }
    if (content.tmpVideoPath) {
      awsKeys.push(content.tmpVideoPath);
    }
    awsKeys = [...awsKeys, ...getThumbnailsKeys(content.thumbnails)];
  }
  return awsKeys.filter(Boolean);
};

const getThumbnailsKeys = (thumbnails) => {
  if (thumbnails) {
    return Object.values(thumbnails).map((e) => e);
  }
};

module.exports = getAllAWSKeys;
