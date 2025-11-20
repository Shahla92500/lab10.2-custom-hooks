
import useLocalStorage from './hooks/useLocalStorage'
import './App.css'
import useFetchData from './hooks/useFetchData'
import useWindowSize from './hooks/useWindowsResize'

function App() {
  const [storedValue, setStoredValue] = useLocalStorage('username', 'Abe')
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const {data, loading, error} = useFetchData('https://jsonplaceholder.typicode.com/todos')

  return (
    <>
      <h1> custom hooks      </h1>
      <button onClick={()=>setStoredValue('Shahla')}>
        Update Username: {storedValue}
      </button>
      <button onClick={()=> setTheme('green')}>
        Theme: {theme}
      </button>
      {loading && <div> Loading....</div>}
      {error && <div></div>}
      {data && data.map(todo => <div key={todo.id}></div>)}

    </>
  )
}

export default App
