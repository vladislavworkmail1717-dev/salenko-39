import "./App.css";

import StatefulCounter from "./components/StatefulCounter";
import ClassCounter from "./components/ClassCounter";

function App() {
  return (
    <div className="container">
      <h1>
        ДЗ 39.1: Компоненти React
        <br />
        Stateful проти Stateless
      </h1>

      <StatefulCounter />
      <ClassCounter />
    </div>
  );
}

export default App;