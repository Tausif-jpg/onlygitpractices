const increament = () => ({
  type: "incr",
  payload: 5
})

const decreament = () => ({
  type: "dec",
  payload: -5
})

const reset = () => ({
  type: "reset"
})

export { increament, decreament, reset }