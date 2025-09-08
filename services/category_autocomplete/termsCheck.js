const termsCheck = (title, search, cat_id, id) => {
  if (title.includes(search) && cat_id === id) {
    return true;
  } else {
    return false;
  }
};

export default termsCheck;
