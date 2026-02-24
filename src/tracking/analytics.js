export const track = (eventName, payload = {}) => {
  console.info('[analytics]', eventName, payload);
};
