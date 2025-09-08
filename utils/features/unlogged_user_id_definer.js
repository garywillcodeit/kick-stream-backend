const unloggedUserIdDefiner = () => {
  let unloggedUserId = "ULU_";

  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

  for (let i = 0; i < 40; i++) {
    const random = Math.round(Math.random() * chars.length - 1);

    unloggedUserId += chars.charAt(random);
  }

  return unloggedUserId + Date.now();
};

module.exports = unloggedUserIdDefiner;
