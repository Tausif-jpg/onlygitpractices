const initialValue={
    count:0
}

const counterReducer=(state=initialValue,action)=>{

    switch(action.type)
    {
        case "inc":return{count:state.count + action.payload}
        case "dec":return{count:state.count + action.payload}
        case "reset" : return{count : action.payload}
        default : return state
    }
}

export  {counterReducer}