import AmountDisplay from './AmountDisplay'
import {CircularProgressbar, buildStyles} from 'react-circular-progressbar'
import { useBudget } from '../hooks/useBudget'
import { useMemo } from 'react'
export default function BudgetTracker() {
   const {state, dispatch, totalExpenses, totalRemaining} = useBudget()
 
   const percentage = +((totalExpenses / state.budget) * 100).toFixed(2)
  return (
    <div className='bg-white p-8 rounded-lg shadow-md'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
        <div className='flex justify-center'>
          <div className='w-64 h-64 bg-gray-100 rounded-full flex items-center justify-center'>
            <CircularProgressbar
            value={percentage}
            styles={buildStyles({
              pathColor : '#3b8df6',
              trailColor : '#f5f5f5'
            })}
            />
          </div>
        </div>
        
        <div className='space-y-6'>
          <div className='flex justify-end'>
            <button 
              className='px-4 py-2 text-sm font-medium text-red-600 hover:text-red-700 border border-red-200 rounded-md hover:bg-red-50 transition-colors duration-150'
              onClick={() => dispatch({type : 'restart'})}
            >
              Resetear Aplicación
            </button>
          </div>
          
          <div className='space-y-4'>
            <AmountDisplay
              label='Presupuesto'
              amount={state.budget}
              className='bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r'
            />

            <AmountDisplay
              label='Disponible'
              amount={totalRemaining}
              className='bg-green-50 border-l-4 border-green-500 p-4 rounded-r'
            />

            <AmountDisplay
              label='Gastado'
              amount={totalExpenses}
              className='bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r'
            />
          </div>
        </div>
      </div>
    </div>
  )
}
