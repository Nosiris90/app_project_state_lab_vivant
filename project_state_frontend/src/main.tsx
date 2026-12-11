import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import ProjectsPage from './ManagementApp'
import { createStore } from './store'
const store = createStore()
createRoot(document.getElementById('root')!).render(<StrictMode><Provider store={store}><ProjectsPage /></Provider></StrictMode>)

