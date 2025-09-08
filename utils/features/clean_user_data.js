const cleanUserData = (user) => {
  if (user) {
    delete user._id;
    delete user.password;
    delete user.avatar;
    delete user.dateOfBirth;
    delete user.createdAt;
    delete user.isTemporarySuspended;
    delete user.suspensionId;
    delete user.termsAcceptance;
    delete user.updatedAt;
    delete user.authTokens;
  }

  return user;
};

module.exports = cleanUserData;
