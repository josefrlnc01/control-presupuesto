import type { Category, DraftExpense, Expense } from "../types";
import {v4 as uuidv4 } from 'uuid'

export type BudgetActions = 
    {type : 'set-budget', payload : {newBudget : number}} |
    {type: 'show-modal'} | 
    {type : 'close-modal'} | 
    {type : 'add-expense', payload : {expense : DraftExpense}} |
    {type : 'delete-expense', payload : {id : Expense['id']}} |
    {type : 'get-expense-by-id', payload : {id : Expense['id']}} | 
    {type : 'editing-expense', payload : {expense : Expense}} |
    {type : 'restart'} |
    {type : 'filter-expense', payload : {id : Category['id']}}



export type BudgetState = {
    budget : number;
    modal : boolean,
    expenses : Expense[],
    editingId : Expense['id'],
    currentCategory : Category['id']
};

const localStorageBudget =  () : number => {
    const budgetsStorageds = localStorage.getItem('storagedBudget')
    return budgetsStorageds ? +budgetsStorageds : 0
}

const localStorageExpenses = () : Expense[] => {
    const storagedsExpenses = localStorage.getItem('storagedExpense');
    return storagedsExpenses ? JSON.parse(storagedsExpenses) : []
}


const createExpense = (draftExpense : DraftExpense) : Expense => {
    return {
        ...draftExpense,
        id : uuidv4()
    }
}

export const initialState: BudgetState = {
    budget: localStorageBudget(),
    modal : false,
    expenses : localStorageExpenses(),
    editingId : '',
    currentCategory : ''
};

export const BudgetReducer = (
    state: BudgetState = initialState,
    action: BudgetActions
) => {
    if (action.type === "set-budget") {
        return {
            ...state,
            budget: action.payload.newBudget,
        };
    }
    if(action.type === 'show-modal'){
        return {
            ...state,
            modal : true
        }
    }
    if(action.type === 'close-modal'){
        return {
            ...state,
            modal : false
        }
    }
    if(action.type === 'add-expense'){
        const expense = createExpense(action.payload.expense)
        return {
            ...state,
            expenses: [...state.expenses, expense],
            modal: false
        }
    }
    if(action.type === 'delete-expense'){
        const filtereds = state.expenses.filter(exp => exp.id !== action.payload.id)
        return {
            ...state,
            expenses : filtereds
        }
    }
    if(action.type === 'get-expense-by-id'){
        return {
            ...state,
            editingId : action.payload.id,
            modal : true
        }
    }
    if(action.type === 'editing-expense'){
        return {
            ...state,
            expenses : state.expenses.map(exp => exp.id === action.payload.expense.id ? action.payload.expense : exp)
        }
    }
    if(action.type === 'restart'){
        return {
            ...state,
            budget: 0,
            expenses : [],
        }
    }

    if(action.type === 'filter-expense'){
        return {
            ...state,
            currentCategory : action.payload.id
        }
    }

    return state;
};
