import { configureStore } from '@reduxjs/toolkit'
import { projectsReducer } from './projectsSlice'
import { projectsService, type ProjectsService } from './projectsService'
export const createStore = (service: ProjectsService = projectsService) => configureStore({
  reducer: { projects: projectsReducer }, middleware: getDefault => getDefault({ thunk: { extraArgument: service } }),
})
export type AppStore = ReturnType<typeof createStore>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
