import { useBudget } from "../hooks/useBudget"
import { useMemo } from "react"
import ExpenseDetails from "./ExpenseDetails"

export default function ExpenseList() {
    const { state } = useBudget()
    
    
    const filteredExpenses = state.currentCategory ? state.expenses.filter(exp => exp.category === state.currentCategory) : state.expenses

    const isEmpty = useMemo(() => filteredExpenses.length === 0, [filteredExpenses])

    if (isEmpty) {
        return (
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
                <p className="text-gray-600 text-lg">No hay gastos registrados aún</p>
                <p className="text-gray-400 text-sm mt-2">Comienza agregando un nuevo gasto</p>
            </div>
        )
    }

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-6 pb-2 border-b border-gray-200">
                Listado de Gastos
            </h2>
            <div className="space-y-4">
                { filteredExpenses.map((expense) => (
                    <ExpenseDetails
                        key={expense.id}
                        expense={expense}
                    />
                ))} 
            </div>
        </div>
    )
}
