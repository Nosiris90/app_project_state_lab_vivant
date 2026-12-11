import {afterEach,expect,it,vi} from 'vitest'
import {cleanup,render,screen,waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {Categories,CategorySelect,Profile} from './Categories'
afterEach(()=>{cleanup();vi.unstubAllGlobals()})
it('liste des catégories chargée depuis le serveur',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>Response.json({categories:[{id:5,name:'Agriculture',project_count:0}]})));const change=vi.fn();render(<CategorySelect value="" onChange={change}/>);
 await screen.findByRole('option',{name:'Agriculture'});await userEvent.selectOptions(screen.getByLabelText('Catégorie'),'Agriculture');expect(change).toHaveBeenCalledWith('Agriculture');expect(screen.queryByRole('option',{name:'Participation'})).not.toBeInTheDocument()
})
it('création de catégorie et suppression désactivée si utilisée',async()=>{
 const fetcher=vi.fn(async(_url:string,options?:RequestInit)=>Response.json(options?.method==='POST'?{id:6}:{categories:[{id:5,name:'Médias',project_count:2}]}));vi.stubGlobal('fetch',fetcher);render(<Categories/>);
 expect(await screen.findByRole('button',{name:'Supprimer Médias'})).toBeDisabled();await userEvent.type(screen.getByLabelText('Nom de la catégorie'),'Agriculture');await userEvent.click(screen.getByRole('button',{name:'Ajouter la catégorie'}));expect(await screen.findByText('Catégorie créée.')).toBeVisible();expect(fetcher.mock.calls.some(([url,o])=>url==='/api/admin/categories'&&o?.method==='POST')).toBe(true)
})
it('profil : enregistrement puis mise à jour des informations affichées',async()=>{
 const user={id:7,name:'Manel',email:'m@example.test'},update=vi.fn();vi.stubGlobal('fetch',vi.fn(async()=>Response.json({user:{...user,name:'Nouveau nom'}})));render(<Profile user={user} onUpdate={update}/>);
 await userEvent.clear(screen.getByLabelText('Mon nom'));await userEvent.type(screen.getByLabelText('Mon nom'),'Nouveau nom');await userEvent.type(screen.getByLabelText('Confirmer avec mon mot de passe'),'Mot-de-passe-test');await userEvent.click(screen.getByRole('button',{name:'Enregistrer mon profil'}));await waitFor(()=>expect(update).toHaveBeenCalledWith({...user,name:'Nouveau nom'}));expect(screen.getByLabelText('Confirmer avec mon mot de passe')).toHaveValue('')
})
