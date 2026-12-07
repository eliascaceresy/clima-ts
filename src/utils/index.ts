export const formatTemperature = (temp: number) => {
  const kelvin = 273.12;
  return parseInt((temp - kelvin).toString());
};
