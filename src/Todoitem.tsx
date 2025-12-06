import {Trash} from "lucide-react";
type Priority = "urgent" | "normal" | "low";

type Todo = {
  id: number;
  text: string;
  priority: Priority;
};

type Props = {
  todo: Todo;
  ondelete: (id: number) => void;
  isSelected: boolean;
  onToggleSelect: (id: number) => void;
};

const TodoItem = ({ todo, ondelete, isSelected, onToggleSelect }: Props) => {
  return (
    <li className="p-3">
      <div className="flex justify-between items-center" >
        <div className="flex items-center gap-2" >
          <input placeholder="k" type="checkbox" onChange={() => onToggleSelect(todo.id)} checked={isSelected} className="checkbox checked-primary checkbox-sm" />
          
          <span className="text-md font-bold">
            <span >{todo.text}</span>
          </span>
          <span className={`badge badge-sm badge-soft" 
              ${todo.priority === "urgent" 
                ?"badge-error"  
                :todo.priority === "normal" 
                 ? "badge-warning" 
                 : "badge-success"}`}>
                {todo.priority}</span>
        </div>
        <button className="btn btn-sm btn-error btn-soft" onClick={() => ondelete(todo.id)}>
          <Trash/>
        </button>
      </div>
    </li>
  );
};

export default TodoItem;
