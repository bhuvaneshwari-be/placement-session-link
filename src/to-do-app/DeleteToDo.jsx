export default function DeleteToDo({
    toDoList,
    setToDoList,
    index
}) {

    const handleDelete = () => {
        const updatedList = toDoList.filter((toDo, i) => i !== index
        );

        setToDoList(updatedList);
    }

    return(
        <>
            <button className="btn btn-danger ms-2 btn-sm" onClick={handleDelete}>Delete</button>
        </>
    );


}


