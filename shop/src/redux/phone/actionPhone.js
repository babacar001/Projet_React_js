import { BUY_PHONE } from './type'

export const buyPhone = arg => {
    return {
        type: BUY_PHONE,
        payload: arg
    }
}