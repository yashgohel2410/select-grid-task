import React from 'react';
import { useState } from 'react'

const SelectGrid = () => {
      const [totalGrid,setTotalGrid] = useState(9);
        const [isSelected,setIsSelected] = useState([])
      const array = Array.from({ length: totalGrid }, (_, index) => index + 1);

const onClick = (index) => {
  if (isSelected.includes(index)) return;

  setIsSelected((prev) => [...prev, index]);
};

const clearDetails = () =>{
    setIsSelected([]);
}
  return (
        <>
        <div className="main">
            <div className=''></div>
            <h3>Task: Grid Selection</h3>
        <div className='gridNumber'>
        <div className=''>Change the Grid Listing</div>
        <input className='input' type="number" min={9} max={100} onChange={(e)=> setTotalGrid(e.target.value)} value={totalGrid} />
        </div>
        <div className="container">
  {array.map((item, index) => (
    <span
      key={index}
      className="grid"
      onClick={() => onClick(index)}
    >
      {isSelected.includes(index)
        ? isSelected.indexOf(index) + 1
        : ""}
    </span>
  ))}

</div>
  <button className='button' onClick={()=>clearDetails()}> Clear</button>

        </div>
        </>
    )
}

export default SelectGrid
