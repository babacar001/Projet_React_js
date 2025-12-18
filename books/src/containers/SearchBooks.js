import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchBooks } from '../redux/actions/actionFetchBooks';
import { v4 as uuidv4 } from 'uuid';
import { addBook } from '../redux/actions/actionAddBooks';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SearchBooks = () => {
  const [title, setTitle] = useState('');
  const state = useSelector(state => state.search);
  const dispatch = useDispatch();

  const handleSubmit = e => {
    e.preventDefault();
    if (title.trim()) dispatch(fetchBooks(title));
  };

  const handleSave = (title, author) => {
    const bookToSave = { title, author };
    dispatch(addBook(bookToSave));
    toast.success("Livre enregistré !");
  };

  const displayFetchBooks = state.isLoading ? (
    <div className='d-flex justify-content-center'>
      <div className='spinner-border text-info' role='status'>
        <span className='visually-hidden'>Loading...</span>
      </div>
    </div>
  ) : state.error ? (
    <p className='text-danger'>{state.error}</p>
  ) : (
    state.fetchBooks.map((data) => {
      const cardId = 'book-' + (data.id || uuidv4());
      return (
        <div className='card mb-2' key={cardId}>
          <div className='card-header'>
            <h5 className='mb-0'>
              <button
                className='btn btn-link collapsed'
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${cardId}`}
                aria-expanded="false"
              >
                {data.volumeInfo.title}
              </button>
            </h5>
          </div>
          <div id={cardId} className='collapse' data-bs-parent="#accordion">
            <div className='card-body'>
              {data.volumeInfo.imageLinks?.thumbnail && (
                <img
                  src={data.volumeInfo.imageLinks.thumbnail}
                  alt={data.volumeInfo.title}
                  className='mb-2'
                />
              )}
              <h4 className='card-title'>Titre: {data.volumeInfo.title}</h4>
              <h5 className='card-title'>
                Auteur: {data.volumeInfo.authors?.join(', ') || 'Inconnu'}
              </h5>
              <p className='card-text'>
                Description: {data.volumeInfo.description || 'Pas de description'}
              </p>
              <a
                className='btn btn-outline-secondary'
                target='_blank'
                rel='noopener noreferrer'
                href={data.volumeInfo.previewLink}
              >
                Plus d'infos
              </a>
              <button
                className='btn btn-outline-secondary ms-3'
                onClick={() => handleSave(data.volumeInfo.title, data.volumeInfo.authors?.join(', '))}
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      );
    })
  );

  return (
    <main role='main'>
      <div className='bg-light p-5 rounded-3 text-center shadow-sm mb-4'>
        <div className='container text-center'>
          <h1 className='display-4'>BOOKS</h1>
          <p>Indiquez le sujet du livre à rechercher sur Google API</p>
          <form
            className='d-flex justify-content-center align-items-center'
            onSubmit={handleSubmit}
          >
            <input
              type='text'
              className='form-control me-2'
              placeholder='Rechercher'
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
            <button className='btn btn-outline-secondary'>Rechercher un livre</button>
          </form>
        </div>
      </div>

      <div className='container' style={{ minHeight: '200px' }}>
        <div id='accordion'>{displayFetchBooks}</div>
      </div>

      {/* Toastify Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </main>
  );
};

export default SearchBooks;
