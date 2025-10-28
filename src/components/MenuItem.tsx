
import type {MenuItemType} from "../types/type"
import type { OrderActions } from "../reducers/order-reducer"

type MenuItemProps = {
    item: MenuItemType
    dispatch: React.Dispatch<OrderActions>
}

export function MenuItem({item, dispatch}: MenuItemProps) {
  return (
    <>
    <button className="border p-4 rounded-lg w-full
                       text-left hover:bg-fuchsia-300
                       transition flex justify-between"
                       onClick={() => dispatch({type: 'add-item', payload: {item}})}>
    <p>{item.name}</p>
    <p className="font-black">${item.price}</p>
    </button>
  </>
  )
}

