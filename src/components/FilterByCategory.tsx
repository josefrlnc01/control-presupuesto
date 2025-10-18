import {categories} from '../data/categories'
import { useBudget } from '../hooks/useBudget'

export default function FilterByCategory() {

  

  const {dispatch} = useBudget()

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch({type : 'filter-expense', payload : {id : e.target.value}})
  }
  return (
    <div className="p-10 rounded-lg shadow-lg">
      <form>
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <label htmlFor="">Filtrar gastos</label>
            <select className='bg-slate-200 rounded-md' onChange={handleChange} >
                
                <option value=''> Todas las categorías </option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}> {cat.name} </option>
                ))}
               
                
            </select>
        </div>
      </form>
    </div>
  )
}
