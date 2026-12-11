import { afterEach, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ManagementApp from './ManagementApp'
import { emptyProject } from './managementApi'
afterEach(()=>{cleanup();vi.unstubAllGlobals();location.hash=''})
it('catalogue : recherche et absence de résultat',async()=>{
 vi.stubGlobal('fetch',vi.fn(async(url:string)=>Response.json(url.includes('/auth/')?{user:null}:{projects:[{...emptyProject,id:1,title:'Atelier collectif',summary:'Un projet public',published:true}]})))
 render(<ManagementApp/>);expect(await screen.findByRole('heading',{name:'Atelier collectif'})).toBeVisible()
 await userEvent.type(screen.getByRole('textbox',{name:'Rechercher un projet'}),'introuvable')
 expect(screen.getByRole('heading',{name:'Aucun projet trouvé'})).toBeVisible()
})
it('panne API : erreur visible sans données fictives',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>Response.json({error:{message:'Service indisponible.'}},{status:503})))
 render(<ManagementApp/>);expect(await screen.findByRole('alert')).toHaveTextContent('Service indisponible.')
 expect(screen.queryByText('Projet manioc')).not.toBeInTheDocument()
})
it('administration anonyme : formulaire de connexion',async()=>{
 location.hash='/admin';vi.stubGlobal('fetch',vi.fn(async()=>Response.json({user:null})))
 render(<ManagementApp/>);expect(await screen.findByLabelText('Mot de passe')).toHaveAttribute('type','password')
 expect(screen.queryByRole('link',{name:'Nouveau projet'})).not.toBeInTheDocument()
})
