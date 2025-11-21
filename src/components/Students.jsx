import { useState } from "react";

export default function Students() {
  const [state, setState] = useState({
    ID: "",
    username: "",
    password: "",
    phone: "",
  });
  const [stds, setStds] = useState([]);
  function handleChange(e) {
    setState({ ...state, [e.target.name]: e.target.value });
  }
  return (
    <div>
      <h1 style={{ color: "red" }}>kasnzckal</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
        }}
        style={{ padding: "20px" }}
      >
        <div>
          <label htmlFor="ID">ID:</label>
          <input name="ID" type="text" onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="username">username:</label>
          <input name="username" type="text" onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="password">password:</label>
          <input name="password" type="text" onChange={handleChange} />
        </div>
        <div>
          <label htmlFor="phone">phone:</label>
          <input name="phone" type="text" onChange={handleChange} />
        </div>
        <button
          onClick={() => {
            setStds([...stds, state]);
            console.log(stds);
          }}
          style={{ color: "blue" }}
        >
          Add
        </button>
      </form>
      <h1>ID:{state.ID}</h1>
    </div>
  );
}
