import {useState} from 'react';

export default function EditTodo({
    toDo, 
    toDoList, 
    setToDoList, 
    index }) {

    const [isEditing, setEditing] = useState(false);
    const [editedTask, setEditedTask] = useState(toDo);

    const handleEdit = () => {
        setEditedTask(toDo);
        setEditing(true);
    }

    const handleSave = () => {
        if(editedTask.trim() === ""){
            return;
        }

        const updatedList = [...toDoList];
        updatedList[index] = editedTask;
        setToDoList(updatedList);
        setEditing(false);
    }

    return (
        <>
            {isEditing ? (
                <div className="d-flex align-items-center gap-2 flex-grow-1">
                    <input 
                        type="text" 
                        value={editedTask} 
                        className="border rounded form-control" 
                        onChange={(e) => setEditedTask(e.target.value)} 
                    />
                    <button className="btn btn-success ms-2 btn-sm" onClick={handleSave}>Save</button>
                </div>
            ) : (
                <div className="d-flex align-items-center gap-2">
                    <span>{toDo}</span>
                    <button className="btn btn-primary ms-2 btn-sm" onClick={handleEdit}>Edit</button>
                </div>
            )}
        </>
    );
}