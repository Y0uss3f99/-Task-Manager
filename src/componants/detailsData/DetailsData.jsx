import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from "react-redux";
import { deleteTask, updateTask } from "../features/taskSlice";

const priorityDot = {
  High: "bg-red-500",
  Medium: "bg-yellow-500",
  Low: "bg-green-500",
};

export default function DetailsData() {
  const dispatch = useDispatch();  
  const allTask = useSelector(state => state.task); 

  useEffect(()=>{
    localStorage.setItem("task",
      JSON.stringify(allTask)
    )
  },[allTask]);
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPriority, setEditPriority] = useState('Medium');

  function startEdit(task) {
    setEditId(task.id);
    setEditName(task.Name);
    setEditPriority(task.Priority);
  }

  function saveEdit(id) {
    dispatch(updateTask({ id, Name: editName, Priority: editPriority }));
    setEditId(null);
  }

  function deletD(id) {
    dispatch(deleteTask(id));
  }

  if (allTask.length === 0) {
    return (
      <div className="mt-6 text-center text-sm text-gray-400">
        No tasks yet. Add one above.
      </div>
    );
  }

  return (
    <div className="mx-auto mt-6 flex w-full max-w-lg flex-col gap-3 px-4">
      {allTask.map((task) => (
        <div
          key={task.id}
          className="flex items-center justify-between rounded-xl border border-gray-100 bg-white px-5 py-4 shadow-sm"
        >
          {editId === task.id ? (
            <div className="flex w-full items-center gap-2">
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="flex-1 rounded-md border border-gray-300 px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
                className="rounded-md border border-gray-300 px-2 py-1 text-sm"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <button
                onClick={() => saveEdit(task.id)}
                className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-4">
                <input type="checkbox" className="h-5 w-5 border-2 border-gray-300" />
                <div>
                  <p className="text-base font-semibold text-gray-900">{task.Name}</p>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${priorityDot[task.Priority]}`} />
                    <span className="text-sm text-gray-400">{task.Priority} priority</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => startEdit(task)} className="text-gray-300 hover:text-blue-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-9.5 9.5a1 1 0 01-.39.242l-3.5 1.167a.5.5 0 01-.633-.633l1.167-3.5a1 1 0 01.242-.39l9.5-9.5z" />
                  </svg>
                </button>
                <button onClick={() => deletD(task.id)} className="text-gray-300 hover:text-red-500">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9 2a1 1 0 00-1 1v1H5.5a.5.5 0 000 1H6v10.5A1.5 1.5 0 007.5 17h5a1.5 1.5 0 001.5-1.5V5h.5a.5.5 0 000-1H12V3a1 1 0 00-1-1H9zM8 5h4v10.5a.5.5 0 01-.5.5h-3a.5.5 0 01-.5-.5V5z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}