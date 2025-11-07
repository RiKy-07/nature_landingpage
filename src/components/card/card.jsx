import React from 'react'
import { Green_bar } from "../green_bar"
import card from "../../assets/image/card.jpg"
function Card() {
  return (
    <React.Fragment>
      <article className='card'>
        <div className="card_size card_image"></div>
        <div className="card_size card_content">
            <Green_bar/>
            <div className='card_content_description'>
                <p>How to go deep into the <br /> mind and hope</p>
            </div>
        </div>
      </article>
    </React.Fragment>
  )
}

export {Card}
