import style from "./App.module.css";
import Form from "./components/form/Form";
import useWeather from "./components/hooks/useWeather";
import WeatherDetail from "./components/weather/WeatherDetail";

function App() {
  const { weather, fetchWeather } = useWeather();

  return (
    <>
      <h1 className={style.title}>Api Clima</h1>
      <div className={style.container}>
        <Form fetchWeather={fetchWeather} />
        {weather.name && <WeatherDetail weather={weather} />}
      </div>
    </>
  );
}

export default App;
