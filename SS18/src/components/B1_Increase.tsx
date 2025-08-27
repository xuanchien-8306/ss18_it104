import React, { useReducer } from 'react'

interface State{
    count: number
}

type Action = {type: "INCREASE"}

function reducer(state: State, action: Action){
    switch (action.type){
        case "INCREASE":
            return{
                count: state.count + 1
            }
        default:
            return state
    }
}
function B1_Increase() {
   const [state, dispatch] = useReducer(reducer, {count: 0})
  return (
    <div>
        <h1>{state.count}</h1>
        <button onClick={()=>{dispatch({type: "INCREASE"})}}>INCREASE</button>
    </div>
  )
}
export default B1_Increase