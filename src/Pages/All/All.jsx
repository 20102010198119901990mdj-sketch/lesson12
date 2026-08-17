import List from "../../Components/List/List";
import { useState, useEffect } from "react";

const All = ({ todoList, setTodoList }) => {
    const [filtered, setFiltered] = useState([]);


    useEffect(()=>{
        setFiltered(todoList.filter(item =>{
            return !item.deleted
        }));
    }, [todoList])
    return (
        <div>
            <List filtered={filtered} todoList={todoList} setTodoList={setTodoList} />
        </div>
    );
}

export default All;
