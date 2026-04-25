import "../components/style.css";

interface props {
    todo: string
    setTodo:React.Dispatch<React.SetStateAction<string>>
    handleadd:(e: React.FormEvent) => void
}
const InputFeild = ({todo,setTodo,handleadd}:props) => {
  return (
    <form onSubmit={handleadd} className="input">
      <input value={todo} onChange={(e)=>setTodo(e.target.value)} className="input__box" placeholder="enter here" />
      <button type="submit" className="input_submit">
        GO
      </button>
    </form>
  );
};

export default InputFeild;
