import { countries } from "../../data/countries";
import styles from "./Form.module.css";

const Form = () => {
  return (
    <form className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="city">Ciudad:</label>
        <input type="text" id="city" name="city" placeholder="Ciudad" />
      </div>
      <div className={styles.field}>
        <label>Pais:</label>
        <select>
          <option>Seleccione una Pais</option>
          {countries.map(country => (
            <option key={country.code} value={country.code}>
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
