import { createSlice } from "@reduxjs/toolkit";
import { nanoid } from "@reduxjs/toolkit";


export const todoslice = createSlice({
    name :'todos',
    initialState:{
        todo:[{
            title: "hellow world",
            id: 1
        }]
    },
    reducers:{
        addTodo:(state,action)=>{
            state.todo.push({
                title: action.payload.title,
                id: nanoid()
            })
        },
        removeTodo:(state,action)=>{
            state.todo.splice(action.payload.index, 1)
        },
        editTodo:(state,action)=>{
            state.todo.splice(action.payload.index , 1 ,{
                title:action.payload.title,
                id: nanoid()
            })
        }
    }

})


export const {addTodo, removeTodo , editTodo} = todoslice.actions
export default todoslice.reducer