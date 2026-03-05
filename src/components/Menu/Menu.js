import React from 'react';
import './Menu.css';

export class Menu extends React.Component
{
    constructor(props)
    {
        super(props);
    }
  
    render()
    {
        return <div className='Menu'>
            <p className='Menu1'>Menu 1</p>
            <p className='Menu1'>Menu 2</p>
            <p className='Menu1'>Menu 3</p>
            <p className='Menu1'>Menu 4</p>
            <p className='Menu1'>Menu 5</p>
        </div>
    }
}
