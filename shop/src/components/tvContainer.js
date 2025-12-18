import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import tv from '../images/tv.png'
import { buyTv } from '../redux/tv/actionTv'


function TvContainer() {
    const tvs = useSelector( state => state.television.tv)
    const dispatch = useDispatch()

    const [totalTv, setTotalTv] = useState(1);

    return (
        <div className='container'>
            <img src={tv} alt="tv" />
            <p> Disponibilité:
                <span id="count"> {tvs}</span>
            </p>

            <div className='btnContainer'>
                <button onClick={() => dispatch(buyTv(totalTv)) }>Acheter</button>
                <input type="number" value={totalTv} onChange={ e => setTotalTv(e.target.value)} />
            </div>
        </div>
    )
}

export default TvContainer