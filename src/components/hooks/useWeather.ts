import axios from "axios";
// import { z } from "zod";
import { object, string, number, type InferOutput, parse } from "valibot";
import type { QueryType } from "../../types";
import { useState } from "react";

// const isWeatherResponse = (weather: unknown): weather is WeatherType => {
//   return (
//     Boolean(weather) &&
//     typeof weather === "object" &&
//     typeof (weather as WeatherType).name === "string" &&
//     typeof (weather as WeatherType).main.temp === "number" &&
//     typeof (weather as WeatherType).main.temp_max === "number" &&
//     typeof (weather as WeatherType).main.temp_min === "number"
//   );
// };

//Zod
// const WeatherZ = z.object({
//   name: z.string(),
//   main: z.object({
//     temp: z.number(),
//     temp_max: z.number(),
//     temp_min: z.number(),
//   }),
// });

// type WeatherZ = z.infer<typeof WeatherZ>;

//Valibot
const WeatherSchema = object({
  name: string(),
  main: object({
    temp: number(),
    temp_max: number(),
    temp_min: number(),
  }),
});

export type WeatherType = InferOutput<typeof WeatherSchema>;

const useWeather = () => {
  const initialState = {
    name: "",
    main: {
      temp: 0,
      temp_max: 0,
      temp_min: 0,
    },
  };

  const [weather, setWeather] = useState<WeatherType>(initialState);
  const [loading, setLoading] = useState<Boolean>(false);
  const [notFound, setNotFound] = useState<Boolean>(false);

  const fetchWeather = async (query: QueryType) => {
    const appID = import.meta.env.VITE_APP_ID;
    setWeather(initialState);
    setNotFound(false);
    setLoading(true);

    try {
      const geoUrl = `http://api.openweathermap.org/geo/1.0/direct?q=${query.city},${query.country}&appid=${appID}`;
      const geoResponse = await axios.get(geoUrl);

      if (!geoResponse.data[0]) {
        setNotFound(true);
        return;
      }

      const { lat, lon } = geoResponse.data[0];
      const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${appID}`;

      // Castear el type, no es recomendable
      // const {data: weatherResult} = await axios.get<WeatherType>(weatherUrl);

      //Type Guard o Assertion, garantiza la comprobación, pero no es recomendable cuando hay mucho que validar
      // no es mantenible
      // const { data: weatherResult } = await axios.get(weatherUrl);
      // const result = isWeatherResponse(weatherResult);

      // ZOD
      // const { data: weatherResult } = await axios.get(weatherUrl);
      // const result = WeatherZ.safeParse(weatherResult);

      // if (result.success) {
      //   console.log(result.data?.name);
      // }

      // Valibot
      const { data: weatherResult } = await axios.get(weatherUrl);
      const result = parse(WeatherSchema, weatherResult);
      if (result) {
        setWeather(result);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    weather,
    loading,
    notFound,
    fetchWeather,
  };
};

export default useWeather;
