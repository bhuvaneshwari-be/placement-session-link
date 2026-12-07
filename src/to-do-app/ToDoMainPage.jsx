import { useState } from "react";
import Edit from "./EditToDo.jsx";
import Delete from "./DeleteToDo.jsx";
import { SearchInput, SearchResults } from "./SearchingToDo.jsx";

export default function ToDoMainPage() {
    const [toDo, setToDo] = useState("");
    const [toDoList, setToDoList] = useState([]);
    const [search, setSearch] = useState("");

    const handleChange = (e) => {
        setToDo(e.target.value);
    };

    const handleAdd = () => {
        if (toDo.trim() === "") {
            return;
        }

        setToDoList([...toDoList, toDo]);
        setToDo("");
    }


    return (
        <>
            <div className="container mt-5">
                <div className="d-flex justify-content-between align-items-center">
                    <h1 className="ms-3 font-bold my-4">To-Do List</h1>
                    <div style={{ width: "300px" }}>
                        <SearchInput search={search} setSearch={setSearch} />
                    </div>
                </div>

                <div className="input-group mb-3">
                    <input type="text" placeholder="Enter a task" value={toDo} className="ms-5 border rounded form-control" onChange={handleChange} />
                    <button className="btn btn-primary ms-2" onClick={handleAdd}>Add</button>
                </div>

                <SearchResults
                    toDoList={toDoList}
                    setToDoList={setToDoList}
                    search={search}
                />

                <ul className="list-group ms-5">
                    {toDoList.map((toDo, index) => (
                        <li key={index} className="list-group-item d-flex align-items-center gap-2">

                            <span>{index + 1}.</span>

                            <Edit
                                toDo={toDo}
                                toDoList={toDoList}
                                setToDoList={setToDoList}
                                index={index}
                            />

                            <Delete
                                toDoList={toDoList}
                                setToDoList={setToDoList}
                                index={index}
                            />

                        </li>

                    ))}

                </ul>
            </div>
        </>
    )
}