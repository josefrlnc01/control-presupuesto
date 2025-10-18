import { createContext, type Dispatch, type ReactNode, useReducer } from "react";
import { BudgetReducer, initialState, type BudgetActions, type BudgetState } from "../reducers/budget-reducer";
import { useMemo } from "react";

type BudgetContextProps = {
    state: BudgetState;
    dispatch: Dispatch<BudgetActions>;
    totalExpenses :number,
    totalRemaining:number
    
    
}

type BudgetProviderProps = {
    children: ReactNode;
}

export const BudgetContext = createContext<BudgetContextProps | undefined>(undefined);

export function BudgetProvider({ children }: BudgetProviderProps) {
    const [state, dispatch] = useReducer(BudgetReducer, initialState);
    const totalExpenses = useMemo(() => state.expenses.reduce((total, expense) =>  (total + expense.amount),0), [state.expenses])
    const totalRemaining =  state.budget - totalExpenses
    return (
        <BudgetContext.Provider
            value={{
                state,
                dispatch,
                totalExpenses,
                totalRemaining
            }}
        >
            {children}
        </BudgetContext.Provider>
    );
}
