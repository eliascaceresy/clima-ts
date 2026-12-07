import style from "./App.module.css";
import Alert from "./components/alert/Alert";
import Form from "./components/form/Form";
import useWeather from "./components/hooks/useWeather";
import Spinner from "./components/spinner/Spinner";
import WeatherDetail from "./components/weather/WeatherDetail";

function App() {
  const { weather, loading, notFound, fetchWeather } = useWeather();

  return (
    <>
      <h1 className={style.title}>Api Clima</h1>
      <div className={style.container}>
        <Form fetchWeather={fetchWeather} />
        {weather.name && <WeatherDetail weather={weather} />}
        {loading && <Spinner />}
        {notFound && <Alert>Ciudad no encontrada!</Alert>}
      </div>
    </>
  );
}

export default App;
