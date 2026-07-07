import { useState } from "react";
import StatelessMessage from "./StatelessMessage";

const StatefulCounter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Stateful Component</h2>

      <p>Лічильник: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        Збільшити
      </button>

      <StatelessMessage count={count} />
    </div>
  );
};

export default StatefulCounter;