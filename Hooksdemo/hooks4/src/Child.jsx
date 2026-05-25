import React from 'react'

function Child ({ fun })
{
    console.log("child is called")
  return (
    <div>
      {}
    </div>
  )
}

export default React.memo(Child)