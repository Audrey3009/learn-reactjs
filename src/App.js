import logo from "./logo.svg";
import "./App.css";

function App() {
  const name = "Nhi";
  const age = 18;
  const isFemale = true;
  const student = {
    name: "Easy Frontend",
  };
  const colorList = ["red", "green", "blue"];

  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Hello {name} - {age} - {isFemale ? "Female" : "Male"}
        </p>

        {isFemale ? <p>Female</p> : <p>Male</p>}

        <p>{student.name}</p>

        <ul>
          {colorList.map((color) => (
            <li key={color} style={{ color }}>
              {color}
            </li>
          ))}
        </ul>

        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;
