import { categories } from "../data/categories"
import { formatDate, formatCurrency } from "../helpers"
import type { Expense } from "../types"
import { useMemo } from "react"


import {
  LeadingActions,
  SwipeableList,
  SwipeableListItem,
  SwipeAction,
  TrailingActions,
} from 'react-swipeable-list';
import 'react-swipeable-list/dist/styles.css';
import { useBudget } from "../hooks/useBudget";
type ExpenseDetailsProps = {
    expense: Expense
}

export default function ExpenseDetails({ expense }: ExpenseDetailsProps) {
    const {dispatch} = useBudget()

    const categoryInfo = useMemo(() => categories.filter(cat => cat.id === expense.category)[0], [expense])

    const leadingActions = () => (
        <LeadingActions>
            <SwipeAction onClick={() => dispatch({type : 'get-expense-by-id', payload : { id : expense.id}})}>
                Actualizar
            </SwipeAction>
        </LeadingActions>
    )

    const trailingActions = () => (
        <TrailingActions>
            <SwipeAction 
            onClick={() => {dispatch({type : 'delete-expense', payload : {id : expense.id}})}}
            destructive={true}>
                Eliminar
            </SwipeAction>
        </TrailingActions>
    )

  


    return (
        <SwipeableList>
            <SwipeableListItem
            maxSwipe={1}
            leadingActions={leadingActions()}
            trailingActions={trailingActions()}>
        
                <div className="bg-white w-full p-5 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center space-x-4">
                            <div>
                                <img src={`icono_${categoryInfo.icon}.svg`} className="w-20" alt="icono-gasto"/>
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">{expense.name}</h3>
                                <p className="text-sm text-gray-500">{categoryInfo.name}</p>
                                <p className="text-xs text-gray-400">{formatDate(expense.date!.toString())}</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-gray-900">
                                {formatCurrency(expense.amount)}
                            </span>
                            
                        </div>
                    </div>
                </div>
            </SwipeableListItem>
        </SwipeableList>
    )
}
