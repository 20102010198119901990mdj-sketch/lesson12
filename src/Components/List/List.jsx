import './list.css';
import { FaTrash, FaCheckCircle, FaStar, FaEdit, FaUndo } from 'react-icons/fa';

const List = ({ todoList, setTodoList, filtered, isTrash = false }) => {
    const deleteTask = (id) => {
        setTodoList(todoList.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    deleted: !item.deleted
                }
            } else{
                return item
            }
        }))
    }

    const permanentDelete = (id) => {
        setTodoList(todoList.filter(item => item.id !== id))
    }

    const markAsImportant = (id) => {
        setTodoList(todoList.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    important: !item.important
                }
            } else {
                return item
            }
        }))
    }

    const markAsCompleted = (id) => {
        setTodoList(todoList.map(item => {
            if (item.id === id) {
                return {
                    ...item,
                    completed: !item.completed
                }
            } else {
                return item
            }
        }))
    }
    return (
        <div className='list'>
            {filtered.length === 0 ? (
                <div className="list-empty">
                    <p>No items here</p>
                </div>
            ) : (
                filtered.map(item => {
                    return <div className={`list-item ${item.completed ? 'completed' : ''} ${item.important ? 'important' : ''}`}>
                        <p className="list-item-text">{item.text}</p>

                        <div className="list-item-btns">
                            {!isTrash && (
                                <>
                                    <button className="btn btn-edit" title="Edit task">
                                        <FaEdit />
                                    </button>
                                    <button className={`btn btn-important ${item.important ? 'active' : ''}`} title="Mark as important"
                                    onClick={()=>{
                                        markAsImportant(item.id)
                                    }}>
                                        <FaStar />
                                    </button>
                                    <button className={`btn btn-completed ${item.completed ? 'active' : ''}`} title="Mark as completed"
                                    onClick={()=>{
                                        markAsCompleted(item.id)
                                    }}>
                                        <FaCheckCircle />
                                    </button>
                                </>
                            )}
                            <button className="btn btn-delete" title={isTrash ? "Restore task" : "Delete task"} 
                            onClick={()=>{
                                deleteTask(item.id)
                            }}
                            >
                                {isTrash ? <FaUndo /> : <FaTrash />}
                            </button>
                            {isTrash && (
                                <button className="btn btn-permanent-delete" title="Permanently delete task" 
                                onClick={()=>{
                                    permanentDelete(item.id)
                                }}
                                >
                                    <FaTrash />
                                </button>
                            )}
                        </div>
                    </div>
                })
            )}



        </div>
    );
}

export default List;
