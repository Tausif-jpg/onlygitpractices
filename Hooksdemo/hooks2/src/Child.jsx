import React from "react";

function Child({fun}){
    console.log("child is called")
}

export default React.memo(Child)