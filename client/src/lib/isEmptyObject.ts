const isEmptyObject = (obj) => {
  // because Object.keys(new Date()).length === 0;
  // we have to do some additional check
  if (!obj) return false;
  return (
    Object.keys(obj).length === 0 &&
    obj.constructor === Object
  );
};

export default isEmptyObject;
