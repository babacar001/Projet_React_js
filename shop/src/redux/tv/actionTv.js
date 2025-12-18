import { BUY_TV } from './type'

export const buyTv = arg => {
    return {
        type: BUY_TV,
        payload: arg
    }
}