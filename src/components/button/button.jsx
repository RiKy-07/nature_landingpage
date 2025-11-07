import React from 'react'

function Button({title, customClass}) {
  return (
    <React.Fragment>
      <button className={`btn  ${customClass}`}>{title}</button>
    </React.Fragment>
  )
}

export {Button}
