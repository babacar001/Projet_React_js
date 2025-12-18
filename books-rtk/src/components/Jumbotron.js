import React from 'react'

const Jumbotron = ({subtitle, children}) => {
  return (
    <div className='bg-light p-5 rounded-3 text-center shadow-sm mb-4'>
        <div className='container text-center'>
            <h1 className='display-4'>BOOKS</h1>
            <p>{subtitle}</p>
               {children}
        </div>        
    </div>
  )
}

export default Jumbotron