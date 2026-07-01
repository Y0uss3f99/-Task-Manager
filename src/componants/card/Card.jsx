import React, { useEffect, useState } from 'react'
import DetailsData from '../detailsData/DetailsData'; 
import { useDispatch } from 'react-redux';
import { addTask } from '../features/taskSlice';

export default function Card() {
  const dispatch = useDispatch(); 

  const [taskName, setTaskName] = useState('');
  const [addPriority, setAddPriority] = useState('Medium');

  function handelTask(value) {
    setTaskName(value);
  }

  function handelPriority(value) {
    setAddPriority(value);
  }

  function addCard() {
    if (!taskName.trim()) return; 
    let data = {
      id: Date.now(),
      Name: taskName,
      Priority: addPriority,
    };
    dispatch(addTask(data)); 
    clear();
  }

  function clear() {
    setTaskName('');
    setAddPriority('Medium');
  }

  return (
    <>
      <div className="w-full px-4">
        <h3 className="text-center my-2 text-xl text-blue-600/85">My task</h3>
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2">
          <input
            aria-label="Name"
            onChange={(e) => handelTask(e.target.value)}
            value={taskName}
            className="w-full sm:w-40 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="add a task..."
          />
          <select
            aria-label="Priority"
            className="w-full sm:w-auto rounded-md border border-gray-300 px-2 py-1.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={addPriority}
            onChange={(e) => handelPriority(e.target.value)}
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
          <button
            onClick={addCard}
            className="w-full sm:w-20 rounded-xl bg-blue-600/70 py-1.5 text-white shadow-lg shadow-black/20 hover:bg-blue-600"
          >
            Add
          </button>
        </div>
      </div>
      <DetailsData />
    </>
  )
}