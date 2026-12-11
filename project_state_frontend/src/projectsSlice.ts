import { createAsyncThunk, createSelector, createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Project, ProjectStatus } from './projects'
import type { ProjectsService } from './projectsService'

type CategoryState = { items: Project[]; status: 'idle' | 'loading' | 'succeeded' | 'failed'; error: string | null; requestId?: string }
export type ProjectsState = { selected: ProjectStatus; categories: Record<ProjectStatus, CategoryState> }
const emptyCategory = (): CategoryState => ({ items: [], status: 'idle', error: null })
const initialState: ProjectsState = { selected: 'en_cours', categories: { en_cours: emptyCategory(), termine: emptyCategory() } }
export const loadProjects = createAsyncThunk<Project[], ProjectStatus, { extra: ProjectsService }>(
  'projects/load', (status, { extra, signal }) => extra.read(status, signal),
)
const slice = createSlice({
  name: 'projects', initialState,
  reducers: { selectCategory(state, action: PayloadAction<ProjectStatus>) { state.selected = action.payload } },
  extraReducers: builder => {
    builder.addCase(loadProjects.pending, (state, action) => {
      const category = state.categories[action.meta.arg]
      category.status = 'loading'
      category.error = null
      category.requestId = action.meta.requestId
    })
    builder.addCase(loadProjects.fulfilled, (state, action) => {
      const category = state.categories[action.meta.arg]
      if (category.requestId !== action.meta.requestId) return
      category.status = 'succeeded'
      category.items = action.payload
      category.requestId = undefined
    })
    builder.addCase(loadProjects.rejected, (state, action) => {
      const category = state.categories[action.meta.arg]
      if (category.requestId !== action.meta.requestId) return
      category.status = action.meta.aborted ? 'idle' : 'failed'
      category.items = []
      category.error = action.meta.aborted ? null : action.error.message ?? 'Impossible de charger les projets.'
      category.requestId = undefined
    })
  },
})
export const { selectCategory } = slice.actions
export const projectsReducer = slice.reducer
export const selectCurrentCategory = (state: { projects: ProjectsState }) => state.projects.categories[state.projects.selected]
export const selectVisibleProjects = createSelector(
  [selectCurrentCategory, (state: { projects: ProjectsState }) => state.projects.selected],
  (category, selected) => category.items.filter(p => p.status === selected).sort((a, b) => a.id - b.id),
)
