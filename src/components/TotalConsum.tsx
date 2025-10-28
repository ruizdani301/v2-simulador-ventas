import type {OrderItemType} from '../types/type'
import { formatCurrency } from '../helpers/index'
import { useMemo } from 'react'
import type { OrderActions } from '../reducers/order-reducer'

type totalProps = {
    order: OrderItemType[]
    tip: number
    dispatch: React.Dispatch<OrderActions>
}
export function TotalConsum({order, tip, dispatch}:totalProps) {
    const subTotal = useMemo(() =>order.reduce((total, item)=> total+ (item.quantity * item.price),0), [order])
    const subTotalTip = useMemo(() => subTotal * tip, [tip, order])
    const Total = useMemo(()=> subTotal + subTotalTip,[subTotal, subTotalTip])
    return (
    <>
        <div className='space-y-3 mt-5'>
            <h2 className='font-black text-2xl'>Total y Propina</h2>
            <p>Subtota a pagar: 
                <span className='font-bold'>{formatCurrency(subTotal)}</span>
            </p>
            <p>Propina:
                <span className='font-bold'>{formatCurrency(subTotalTip)}</span>
            </p>
            <p>Total a pagar:
                <span className='font-bold'>{formatCurrency(Total)}</span>
            </p>
            <button className='w-full bg-black text-white text-2xl disabled:opacity-10'
            disabled={Total === 0}
            onClick={() => dispatch({type: 'place-order'})}>
                Guardar orden
            </button>

        </div>
    </>
  )
}
