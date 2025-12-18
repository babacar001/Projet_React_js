import React, { useState } from 'react'
import { connect } from 'react-redux'
import { addBook, deleteAllBooks, deleteBook } from '../redux/actions/actionAddBooks'
import { motion, AnimatePresence } from "framer-motion";

const AddBooks = ({libraryData, addBook, deleteBook, deleteAll}) => {
                  
    const initialState = {
        title: '',
        author: ''
    }

    const [newData, setNewData] = useState(initialState)

    const handleSubmit = e => {
        e.preventDefault();
        addBook(newData);
        setNewData(initialState)
    }

    const displayData = libraryData.length > 0 ?
    <AnimatePresence>
        {
            libraryData.map(data => {
                return (
                    <li key={data.id} className='list-group-item list-group-item-light d-flex justify-content-between'>
                        <span><strong>Titre : </strong> {data.title} </span>
                        <span><strong>Auteur : </strong> {data.author} </span>
                        <span 
                           className='btn btn-danger'
                           onClick={() => deleteBook(data.id)}
                        >
                        x
                        </span>
                    </li>
                )
            }) 
        }
    </AnimatePresence>

    : <p className='text-center'>aucune data a afficher</p>

    const deleteAllBooksBtn = libraryData.length > 0 && 
    <div className='d-flex justify-content-center'>
       <button
          className='btn btn-danger mt-4 mb-5'
          onClick={() => deleteAll()}
        >
          Effacer tous les livres
        </button>
     </div>



  return (
    <main role='main'>
        <div className='bg-light p-5 rounded-3 text-center shadow-sm mb-4'>
            <div className='container text-center'>
                <h1 className='display-4'>BOOKS</h1>
                <p>Ajouter un livre à votre bibliothèque</p>
                <form className='d-flex justify-content-center align-items-center' onSubmit={handleSubmit}>
                    <div className='form-group'>
                        <input 
                           value={newData.title}
                           type='text' 
                           className='form-control' 
                           placeholder='Titre'
                           required
                           onChange={(e) =>setNewData({...newData, title: e.target.value})}
                        />
                    </div>
                    <div className='form-group ms-3'>
                        <input 
                           value={newData.author}
                           type='text' 
                           className='form-control' 
                           placeholder='Auteur'
                           required
                           onChange={(e) =>setNewData({...newData, author: e.target.value})}
                        />
                    </div>
                    <div className='form-group'>
                        <button className='btn btn-outline-secondary ms-3'>Ajouter un livre</button>
                    </div>
                </form>
            </div>
        </div>
        <div className='container' style={{minHeight: '200px'}}>

            <div className='row'>
                <div className='col-md-12'>
                    <ul className='list-group'>
                        {displayData}
                    </ul>
                    {deleteAllBooksBtn}

                </div>
            </div>

        </div>
    </main>
  )
}

const addStateToProps = state => {
    return {
        libraryData: state.library
    }
}

const addDispatchToProps = (dispatch) => {
    return {
        addBook: param => dispatch(addBook(param)),
        deleteBook: id => dispatch(deleteBook(id)),
        deleteAll: () => dispatch(deleteAllBooks())
    }
}

export default connect(addStateToProps, addDispatchToProps)(AddBooks)