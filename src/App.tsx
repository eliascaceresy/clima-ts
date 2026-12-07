import style from "./App.module.css";
import Form from "./components/form/Form";

function App() {
  return (
    <>
      <h1 className={style.title}>Api Clima</h1>
      <div className={style.container}>
        <Form />
        <p>2</p>
      </div>
    </>
  );
}

export default App;
