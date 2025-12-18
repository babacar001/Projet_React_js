import { useState } from "react"
import { addBook as addBookAction } from "../features/library/LibrarySlice"
import { useDispatch } from "react-redux"


const Card = ({booksArray}) => {

 const [clickedIds, setClickedIds] = useState([])

  const dispatch = useDispatch();

  const handleSave = (id, title, author) => {
    const bookToSave = {title, author} 
    dispatch(addBookAction(bookToSave));

    setClickedIds([...clickedIds, id])

  }

  const handleIsDisabled = id => {
    return clickedIds.includes(id)
  }

  return booksArray.map(({id, volumeInfo}) => (
            <div className='card mb-2' key={id}>
          <div className='card-header'>
            <h5 className='mb-0'>
              <button
                className='btn btn-link collapsed'
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${id}`}
                aria-expanded="false"
              >
                {volumeInfo.title}
              </button>
            </h5>
          </div>
          <div id={id} className='collapse' data-bs-parent="#accordion">
            <div className='card-body'>
              {
                 volumeInfo.hasOwnProperty('imageLinks') && 
                 <img src="volumeInfo.imageLinks.thumbnail" alt={volumeInfo.title} />
              }
              <br/>
              <h4 className='card-title'>Titre: {volumeInfo.title}</h4>
              <h5 className='card-title'>Auteur: {volumeInfo.authors} </h5>
              <p className='card-text'>Description: {volumeInfo.hasOwnProperty('description') && volumeInfo.description } </p>
              <a
                className='btn btn-outline-secondary'
                target='_blank'
                rel='noopener noreferrer'
                href={volumeInfo.previewLink}
              >
                Plus d'infos
              </a>
              {
                !handleIsDisabled(id) && 
                <button
                   className='btn btn-outline-secondary ms-3'
                   onClick={() => handleSave(id, volumeInfo.title, volumeInfo.authors[0])}
                >
                    Enregistrer
                </button>         
              }
              
            </div>
          </div>
        </div>
  ))    
}

export default Card