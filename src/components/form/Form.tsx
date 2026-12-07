import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { countries } from "../../data/countries";
import styles from "./Form.module.css";
import type { QueryType } from "../../types";
import Alert from "../alert/Alert";

type FormPropsType = {
  fetchWeather: (query: QueryType) => Promise<void>;
};

const Form = ({ fetchWeather }: FormPropsType) => {
  const [query, setQuery] = useState<QueryType>({
    city: "",
    country: "",
  });
  const [alert, setAlert] = useState("");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement, HTMLInputElement | HTMLSelectElement>) => {
    setQuery({ ...query, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (Object.values(query).includes("")) {
      setAlert("Todos los campos con obligatorios!");
      return;
    }

    fetchWeather(query);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {alert && <Alert>{alert}</Alert>}
      <div className={styles.field}>
        <label htmlFor="city">Ciudad:</label>
        <input type="text" id="city" name="city" placeholder="Ciudad" value={query.city} onChange={handleChange} />
      </div>
      <div className={styles.field}>
        <label htmlFor="country">Pais:</label>
        <select id="country" name="country" value={query.country} onChange={handleChange}>
          <option className={styles.option}>Seleccione una Pais</option>
          {countries.map(country => (
            <option className={styles.option} key={country.code} value={country.code}>
              {country.name}
            </option>
          ))}
        </select>
      </div>
      <input type="submit" value="Consultar Clima" className={styles.submit} />
    </form>
  );
};

export default Form;
