import React from "react";
import "./styles.css";

interface Props {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: (e:React.FormEvent)=>void;
}

const InputField: React.FC<Props> = ({ todo, setTodo,handleAdd }) => {
  return (
    <form onSubmit={handleAdd} className="input">
      <input
        type="text"
        placeholder="Enter the task"
        className="input__box"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button className="input__submit" type="submit">Go</button>
    </form>
  );
};

export default InputField;
