import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import phone from '../images/phone.png'
import { buyPhone } from '../redux/phone/actionPhone'

function PhoneContainer() {

  const phones = useSelector( state => state.phone.phones)
  const dispatch = useDispatch()

  const [totalPhone, setTotalPhone] = useState(1); 

  return (
    <div className='container'>
        <img src={phone} alt="phone" />
        <p>
            Disponibilité: 
            <span id="count"> { phones }</span>
        </p>

        <div className='btnContainer'>
          <button onClick={() => dispatch(buyPhone(totalPhone)) }>Acheter</button>
          <input type="number" value={totalPhone} onChange={ e => setTotalPhone(e.target.value)} />
        </div>
    </div>
  )
}

export default PhoneContainer





// import { connect } from 'react-redux'
// import phone from '../images/phone.png'
// import { buyPhone } from '../redux/phone/actionPhone'

// function PhoneContainer(props) {

//     console.log(props)

//   return (
//     <div className='container'>
//         <img src={phone} alt="phone" />
//         <p>
//             Disponibilité: 
//             <span id="count"> { props.phones }</span>
//         </p>
//         <button onClick={() => props.buyPhone()}>Acheter</button>
//     </div>
//   )
// }

// const mapStateToProps = (state) => {
//     return {
//         phones: state.phones
//     }
// }

// const mapDispatchToProps = (dispatch) => {
//     return {
//         buyPhone: () => dispatch(buyPhone())
//     }
// }

// export default connect(mapStateToProps, mapDispatchToProps)(PhoneContainer)