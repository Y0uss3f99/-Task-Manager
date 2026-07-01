import { createSlice } from "@reduxjs/toolkit"; 
const saveTasks=JSON.parse(localStorage.getItem("task")) ||[]
const taskSlice = createSlice({
  name: 'task',
  initialState: saveTasks,
  reducers: {
    addTask(state, action) {          
      state.push(action.payload);
    },
    deleteTask(state, action) {        
      return state.filter(task => task.id !== action.payload);
    },
    updateTask(state, action) {      
      const task = state.find(t => t.id === action.payload.id);
      if (task) {
        task.Name = action.payload.Name;
        task.Priority = action.payload.Priority;
      }
    }
  }
});

export const { addTask, deleteTask, updateTask } = taskSlice.actions; 
export default taskSlice.reducer; // ❌ كان .reducers بزيادة s