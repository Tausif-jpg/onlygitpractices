const initialValues = {
  count: 0
}

const counterReducer = (state = initialValues, action) => {

  switch (action.type) {

    case "incr":
      return { count: state.count + action.payload }

     case "dec":
      return { count: state.count + action.payload }

    case "reset":
      return { count: 0 }

    default:
      return state
  }
}

export { counterReducer }