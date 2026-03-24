import React from 'react';

const Boton1 = ({label, onClick})=>{
    return(
        <><div>
        <button onClick={onClick} className='btn btn-light'>{label}</button>
        </div>
        </>
    )}

export default Boton1