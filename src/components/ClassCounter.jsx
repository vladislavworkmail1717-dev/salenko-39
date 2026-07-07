import { Component } from "react";

class ClassCounter extends Component {
  state = {
    count: 0,
  };

  increment = () => {
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div className="card">
        <h2>Class Component</h2>

        <p>Лічильник: {this.state.count}</p>

        <button onClick={this.increment}>
          Збільшити
        </button>
      </div>
    );
  }
}

export default ClassCounter;