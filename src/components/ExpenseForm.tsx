import DatePicker from 'react-date-picker'
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'
import { categories } from '../data/categories'
import type { DraftExpense } from '../types'
import { useState } from 'react'
import type { Value } from 'react-calendar/dist/shared/types.js'
import ErrorForm from './ErrorForm'
import { useBudget } from '../hooks/useBudget'
import { useEffect } from 'react'

export default function ExpenseForm() {
    const {dispatch, state, totalRemaining} = useBudget()
    const [expense, setExpense] = useState<DraftExpense>({
        name : '',
        amount : 0,
        category : '',
        date : new Date()
    })

    const [previousAmount, setPreviousAmount] = useState(0)


      useEffect(() => {
            if(state.editingId){
                const actualState = state.expenses.filter(exp => exp.id === state.editingId)[0]
                setExpense(actualState)
                setPreviousAmount(actualState.amount)
            }
        }, [state.editingId])

    const [error, setError] = useState('')

    const handleChange = ( e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLSelectElement>) => {
       const {name, value} = e.target
       const isAmountField = ['amount'].includes(name)
      
        setExpense({
            ...expense,
            [name] : isAmountField ? Number(value) : value
        })
      
    }

     const handleChangeDate = (value : Value) => {
        setExpense({
            ...expense,
            date : value
        })
     }

     const handleSubmit = ( e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        //validar
        if(Object.values(expense).includes('')){
            setError('Todos los campos deben rellenarse')
            return
        }
        console.log(expense.amount)
        console.log(previousAmount)
        if((expense.amount - previousAmount) > totalRemaining){
            setError('El gasto es mayor al dinero disponible')
            return
        }

        //Agregar nuevo gasto
        if(state.editingId){
            dispatch({type : 'editing-expense', payload : {expense : {id : state.editingId, ...expense}}})
        } else {
             dispatch({type : 'add-expense', payload: {expense}})
        }
       

       
        setExpense({
        name : '',
        amount : 0,
        category : '',
        date : new Date()
    })
    setPreviousAmount(0)
     }
  return (
    
    <form className='space-y-6 bg-white p-8 rounded-lg shadow-md' onSubmit={handleSubmit}>
        <legend className='text-2xl font-bold text-gray-800 text-center pb-4 border-b border-gray-200 w-full'>
            {state.editingId ? 'Actualizar gasto' : 'Nuevo gasto'}
        </legend>
        {error && <ErrorForm>{error}</ErrorForm>}
        
        <div className='space-y-1'>
            <label htmlFor='expenseName' className='block text-sm font-medium text-gray-700'>
                Nombre del gasto
            </label>
            <input 
                type='text'
                value={expense.name}
                id='name'
                name='name'
                placeholder='Ej: Compras del supermercado'
                onChange={handleChange}
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border'
            />
        </div>
        
        <div className='space-y-1'>
            <label htmlFor='expenseCategory' className='block text-sm font-medium text-gray-700'>
                Categoría
            </label>
            <select
                id='category'
                name='category'
                value={expense.category}
                onChange={handleChange}
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border bg-white'
            >
                <option value=''>Seleccione una categoría</option>
                {categories.map(cat => (
                    <option
                        key={cat.id}
                        value={cat.id}
                    >
                        {cat.name}
                    </option>
                ))}
            </select>
        </div>

        <div className='space-y-1'>
            <label htmlFor='expenseQuantity' className='block text-sm font-medium text-gray-700'>
                Cantidad (€)
            </label>
            <input 
                type='number'
                id='amount'
                name='amount'
                placeholder='0.00'
                step='0.01'
                min='0'
                value={expense.amount || ''}
                onChange={handleChange}
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border'
            />
        </div>

        <div className='space-y-1'>
            <label htmlFor='expenseDate' className='block text-sm font-medium text-gray-700'>
                Fecha del gasto
            </label>
            <DatePicker
                className='mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border bg-white'
                value={expense.date}
                onChange={handleChangeDate}
                format='dd/MM/yyyy'
                clearIcon={null}
            />
        </div>

        <input 
            type='submit' 
            className='w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition duration-150 ease-in-out transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50'
            value={state.editingId ? 'Actualizar' : 'Guardar nuevo gasto'}
        >
            
        </input>
    </form>
  )
}
