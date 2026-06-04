import { useContext, createContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: 1,
            todo: ' todo msg',
            Completetd: false
        }
    ],
    Addtodo: (todo) => {},
    Deletetodo: (id) => {},
    Updatetodo: (id, todo) => {},
    ToggleCompleted: (id) => {}
})

export const useTodo = () => {
    return useContext(TodoContext)
}

export const TodoProvider = TodoContext.Provider