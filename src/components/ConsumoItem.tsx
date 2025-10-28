import type { OrderItemType } from '../types/type'
import {formatCurrency} from '../helpers/index'
import type { OrderActions } from '../reducers/order-reducer'
type orderProps = {
  order: OrderItemType[]
  dispatch: React.Dispatch<OrderActions>
}
export function ConsumoItem({order, dispatch}:orderProps) {
    return (
    <div>
        <h2 className='font-black text-4xl'>Consumo</h2>
        <div className='space-y-3 mt-5'>
            {order.map(item =>(
                   
                    <div key={item.id} className='flex justify-between border-t items-center border-fuchsia-200 last-of-type:border-b'>
                        <div>
                            <p className='text-lg'>
                                {item.name} - {formatCurrency(item.price)}
                            </p>
                            <p className='font-black'>Cantidad {item.quantity} - {formatCurrency(item.price * item.quantity)}</p>
                        </div>
                        <button className='bg-red-500 h-8 w-8 rounded-full text-white'
                        onClick={() => dispatch({type: 'remove-item', payload: {itemId: item.id}})}>
                            x
                        </button>
                    </div>

            ))}
            
        </div>
    </div>
  )
}
