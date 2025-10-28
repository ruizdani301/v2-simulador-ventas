import { useState } from "react";
import type { OrderItemType, MenuItemType } from "../types/type"

// usamos generics para decirle a useState que tipo de dato va a manejar
export function useOrder() {
    const [order, setOrder] = useState<OrderItemType[]>([])
    const [tip , setTip] = useState(0)

    const addItem = (item: MenuItemType ) => {
        const itemInOrder = order.findIndex((orderItem) =>  orderItem.id === item.id)
        if (itemInOrder > -1) {
            const newOrder = [...order]
            newOrder[itemInOrder].quantity += 1
            //const newOrder = order.map(orderItem => orderItem.id === item.id ? {...orderItem, quantity:orderItem.quantity + 1} : orderItem)
            setOrder(newOrder)
            
        }
        else {
        const newItem = {...item, quantity: 1}
        setOrder([...order, newItem])
        }
        console.log(order)
    }
    const removeItem = (itemId: MenuItemType["id"]) => {
        //const itemInOrder = order.findIndex((orderItem) =>  orderItem.id === itemId)
    //     if (itemInOrder > -1) {
    //         const newOrder = order.filter(orderItem => orderItem.id !== itemId)
    //         console.log(newOrder)
    //         if (newOrder[itemInOrder].quantity > 1) {
    //             newOrder[itemInOrder].quantity -= 1
    //             setOrder(newOrder)
    //         } else {
    //             // eliminar el item del order
                 setOrder(order.filter(orderItem => orderItem.id !== itemId))
    //         }
    //     }
     }
    
    const placeOrder = ()=>{
        setOrder([])
        setTip(0)
    } 
    return {
        order,
        tip,
        setTip,
        addItem,
        removeItem,
        placeOrder
    }
}