import React from 'react';
import './header.css';

export class Header extends React.Component
{
    constructor(props)
    {
        super(props);
    }
  
    render()
    {
        return <div className='Black'>
          <p className='Header_text'>Header</p>
          <div className='Navi'>
            <p className='text'>Nav</p>
            <p className='text'>1</p>
            <p className='text'>2</p>
            <p className='text'>3</p>
          </div>
        </div>
    }
}
