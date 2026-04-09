import { MyApp } from './MyApp/MyApp';
import { Email } from './Email';
import './App.css';

function App() {

  const name = 'Atmos';
  const element = <h1>Header h1 - {name}</h1>
  const condition = true;

  const response = "<div>alert('error message')</div>";

  return (
    <>
      <h1>Unit 1.5 - JSX</h1>
      <p>React + Vite</p>
      <div>{element}</div>
      <div>{response}</div>
      <div dangerouslySetInnerHTML={{ __html: response }}></div>
      {condition && <MyApp />}
      <Email />

      <input type="checkbox" checked={false} readOnly />
      <div>
        <button disabled>Push</button>
      </div>

    </>
  );
}

export default App;
