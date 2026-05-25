const increament = ()=>{
    return{
        type:'inc',
        payload:5
    }
}

const decreament = () =>{
    return{
        type:"dec",
        payload : -5
    }
}

const reset=()=>{
    return{
        type:"reset",
        payload:0
    }
}

export {increament,decreament,reset}