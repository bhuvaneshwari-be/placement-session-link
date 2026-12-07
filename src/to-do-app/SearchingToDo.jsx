
import { useState } from "react";
import Edit from "./EditToDo.jsx";
import Delete from "./DeleteToDo.jsx";

export function SearchInput({ search, setSearch }) {
    return (
        <input
            type="text"
            placeholder="Search ToDo"
            className="form-control"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}

export function SearchResults({
    toDoList,
    setToDoList,
    search
}) {

    const filteredList = toDoList
        .map((toDo, index) => ({ toDo, index }))
        .filter((item) =>
            item.toDo.toLowerCase().includes(search.toLowerCase())
        );

    return (
        <>
            {search.trim() !== "" && (
                <ul className="list-group mb-3 ms-5">

                    {filteredList.length > 0 ? (
                        filteredList.map(({ toDo, index }) => (
                            <li
                                key={index}
                                className="list-group-item d-flex align-items-center gap-2"
                            >
                                {index + 1}.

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
                        ))
                    ) : (
                        <li className="list-group-item text-danger">
                            No ToDo Available
                        </li>
                    )}

                </ul>
            )}
        </>
    );
}
