import React, { useState } from 'react';
import { GoPlusCircle } from "react-icons/go";
import { FiMinusCircle } from "react-icons/fi";


import './Questions.scss';

const FAQitem = (props) => {
  const [answer, setAnswer] = useState(false);

  const showAnswer = () => {
    setAnswer(!answer);
  };

  return (
    <div className='faq'>
      <div className='single'>
        <div className='text'>
          <button type='button' className='ob-btn' onClick={showAnswer}>
            {answer ? < FiMinusCircle className='up' /> : <GoPlusCircle />}
          <h4>{props.title}</h4>
          </button>
        </div>
      </div>
      {/* <div className="ans">
        <div className='answer' style={{ display: answer ? 'block' : 'none' }}>
          <p>{props.answer}</p>
        </div>
      </div> */}
    </div>
  );
};

export default FAQitem;
