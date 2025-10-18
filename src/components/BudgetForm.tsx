import { useState } from "react"
import type { Budget } from "../types"
import { useBudget } from "../hooks/useBudget"


const initialState: Budget = {
    quantity: 0
}

export default function BudgetForm() {
    const { dispatch } = useBudget()
    const [budget, setBudget] = useState<Budget>(initialState)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const value = +e.target.value;
        setBudget({
            ...budget,
            quantity: value
        })
    }

    const isValid = () => {
        return budget.quantity > 0 && typeof budget.quantity === "number"
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (isValid()) {
            dispatch({ type: "set-budget", payload: { newBudget: budget.quantity } });
            setBudget({
                ...initialState,


            })
        }
    }

    return (
        <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-800 text-center pb-4 mb-6 border-b border-gray-200">
                Definir Presupuesto
            </h2>
            <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-2">
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700">
                        Presupuesto Inicial (€)
                    </label>
                    <input
                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                        placeholder="Ej: 1000"
                        id="budget"
                        type="number"
                        min="0"
                        step="0.01"
                        onChange={handleChange}
                        value={budget.quantity || ''}
                    />
                </div>
                <button 
                    type="submit"
                    disabled={!isValid()}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-150 ease-in-out transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                >
                    Definir Presupuesto
                </button>
            </form>
        </div>
    )
}
