import { formatTemperature } from "../../utils";
import type { WeatherType } from "../hooks/useWeather";
import styles from "./WeatherDetails.module.css";

type WeatherDetailsPropsType = {
  weather: WeatherType;
};

const WeatherDetail = ({ weather }: WeatherDetailsPropsType) => {
  return (
    <div className={styles.container}>
      <h2>Clima de: {weather.name}</h2>
      <p className={styles.current}>{formatTemperature(weather.main.temp)}&deg;C</p>
      <div className={styles.temperatures}>
        <p>
          Min: <span>{formatTemperature(weather.main.temp_min)}&deg;C</span>
        </p>
        <p>
          Min: <span>{formatTemperature(weather.main.temp_max)}&deg;C</span>
        </p>
      </div>
    </div>
  );
};

export default WeatherDetail;
