import BudgetForm from "./components/BudgetForm"
import { useEffect, useMemo } from "react"
import { useBudget } from "./hooks/useBudget"
import BudgetTracker from "./components/BudgetTracker"
import ExpenseModal from "./components/ExpenseModal"
import ExpenseList from "./components/ExpenseList"
import FilterByCategory from "./components/FilterByCategory"


function App() {
  const {state} = useBudget()
  const isValidNumber = useMemo(() => state.budget > 0 ,[state.budget]) 
  
  useEffect(() => {
    localStorage.setItem('storageBudget', state.budget.toString())
    localStorage.setItem('storagedExpense', JSON.stringify(state.expenses))
  },[state])

  return (
    <>
     <header className='bg-blue-400 py-8  max-h-72'>
      <h1 className='uppercase text-center font-black text-4xl text-white'>Planificador de gastos</h1>
     </header>
     <div className="max-w-3xl mx-auto  rounded-lg mt-10">
      {isValidNumber  ? <BudgetTracker/> : <BudgetForm/>}
     </div>
     {isValidNumber && (
     <main className="max-w-3xl mx-auto py-10">
      <FilterByCategory/>
      <ExpenseModal />
      <ExpenseList/>
     
    
     </main>
      )}
    </>
  )
}

export default App
