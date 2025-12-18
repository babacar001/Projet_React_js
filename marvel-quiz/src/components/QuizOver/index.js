import React, { Fragment, useEffect, useState } from 'react'
import Modal from '../Modal';
import axios from 'axios';

const QuizOver = React.forwardRef( (props, ref) => {

   const {levelNames, score, maxQuestions, quizLevel, percent, loadLevelQuestions} = props;

    const [asked, setAsked] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [characterInfos, setCharacterInfos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setAsked(ref.current)
        if (localStorage.getItem('marvelStorageDate')) {
          const date = localStorage.getItem('marvelStorageDate')
          checkDataAge(date)
        }
    },[ref])

    const checkDataAge = date => {
      const today = Date.now();
      const timeDifference = today - date

      const daysDifference = timeDifference / (1000 * 3600 *24)

      if (daysDifference >= 15) {
        localStorage.clear();
        localStorage.setItem('marvelStorageDate', Date.now());
      }
    }

    const showModal = id =>{
        setOpenModal(true)

        if (localStorage.getItem(id)) {
          setCharacterInfos(JSON.parse(localStorage.getItem(id)));
          setLoading(false)
        }else {
            axios
            .get()
            .then( response => {
                setCharacterInfos(response.data);
                setLoading(false)
                localStorage.setItem(id, JSON.stringify(response.data));
                if(!localStorage.getItem('marvelStorageDate')){
                  localStorage.setItem('marvelStorageDate', Date.now());
                }
            })
            .catch(err => console.log(err))
        }


    }

    const hideModal = () => {
      setOpenModal(false);
      setLoading(true)
    }

    const averageGrade = maxQuestions /2

    if (score < averageGrade) {
      setTimeout(() => {loadLevelQuestions(0)}, 3000);
    }

    const decision = score >= averageGrade ? (
      <Fragment>
        <div className='stepsBtnContainer'>
       {
           quizLevel < levelNames.length ?
           (  
              <Fragment>
                <p className='successMsg'>Bravo, passez au niveau suivant</p>
                <button 
                    className='btnResult success'
                    onClick={() => loadLevelQuestions(quizLevel)}
                >
                 Niveau Suivant
               </button>
              </Fragment>
           )
           :
           (
             <Fragment>
               <p className='successMsg'>Bravo, vous etes un expert</p>
               <button 
                    className='btnResult gameOver'
                    onClick={() => loadLevelQuestions(0)}
              >
                Accueil
              </button>
             </Fragment>
           )
       }
       </div>
       <div className='percentage'>
          <div className='progressPercent'>Reussite : {percent} %</div>
          <div className='progressPercent'>Note: {score}/{maxQuestions}</div>
      </div>
      </Fragment>
    ):
    (
      <Fragment>
          <div className='stepsBtnContainer'>
            <p className='failureMsg'>Bous avez echoue</p>
          </div>
        <div className='percentage'>
          <div className='progressPercent'>Reussite : {percent} %</div>
          <div className='progressPercent'>Note: {score}/{maxQuestions}</div>
        </div>
      </Fragment>
    )

   const questionAnswer = score >= averageGrade ? (
        asked.map(question => {
        return (
          <tr key={question.id}>
            <td>{question.question}</td>
            <td>{question.answer}</td>
            <td>
                <button 
                  className='btnInfo'
                  onClick={() => showModal(question.heroId)}
                >
                Infos
                </button>
            </td>
          </tr>
        )
      })
    ):
    (
      <tr>
        <td colSpan="3">
            <p style={{textAlign: 'center', color: 'red' }}>
              Pas de reponse!
            </p>
        </td>
      </tr>
    )
    
    const resultInModal = !loading ? (
      <Fragment>
          <div className='modalHeader'>
                <h2>{characterInfos.data.results[0].name}</h2>
           </div>

          <div className='modalBody'>
            <h3>Titre body</h3>
          </div>

          <div className='modalFooter'>
             <button className='modalBtn'>Fermer</button>
          </div>
       </Fragment>
    ):
    (
      <Fragment>
          <div className='modalHeader'>
                <h2>Reponse marvel ...</h2>
           </div>

          <div className='modalBody'>
            
          </div>

       </Fragment>
    )

      return (
        <Fragment>
            {decision}
          <hr/>
          <p>Les reponses aux questions posees :</p>
          <div className='answerContainer'>
              <table className='answers'>
                <thead>
                  <tr>
                    <th>Question</th>
                    <th>Reponses</th>
                    <th>Infos</th>
                  </tr>
                </thead>
                <tbody>
                  {questionAnswer}
                </tbody>
              </table>
          </div>
          <Modal showModal={openModal} hideModal={hideModal}>

                {resultInModal}
          </Modal>
        </Fragment>
      )
})



export default React.memo(QuizOver)