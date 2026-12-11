import {afterEach,expect,it,vi} from 'vitest'
import {cleanup,render,screen,waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {Accounts,ProjectImage} from './Accounts'
afterEach(()=>{cleanup();vi.unstubAllGlobals()})
it('création administrateur depuis le formulaire',async()=>{
 const fetcher=vi.fn(async(_url:string,options?:RequestInit)=>Response.json(options?.method==='POST'?{id:2}:{users:[]}));vi.stubGlobal('fetch',fetcher)
 render(<Accounts onPasswordChanged={()=>{}}/>);const user=userEvent.setup()
 await user.type(screen.getByLabelText('Nom',{exact:true}),'Manel');await user.type(screen.getByLabelText('Adresse courriel'),'manel@example.test')
 await user.type(screen.getByLabelText('Mot de passe initial',{exact:true}),'Mot-de-passe-test');await user.type(screen.getByLabelText('Confirmer le mot de passe initial'),'Mot-de-passe-test')
 await user.click(screen.getByRole('button',{name:'Créer le compte'}));expect(await screen.findByRole('status')).toHaveTextContent('a été créé')
 expect(fetcher.mock.calls.some(([url,options])=>url==='/api/admin/accounts'&&options?.method==='POST')).toBe(true)
})
it('changement : confirmation puis reconnexion',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>Response.json({users:[],ok:true})));const changed=vi.fn();render(<Accounts onPasswordChanged={changed}/>);const user=userEvent.setup()
 await user.type(screen.getByLabelText('Mot de passe actuel'),'Ancien-mot-de-passe');await user.type(screen.getByLabelText('Nouveau mot de passe',{exact:true}),'Nouveau-mot-de-passe');await user.type(screen.getByLabelText('Confirmer le nouveau mot de passe'),'Autre-mot-de-passe')
 await user.click(screen.getByRole('button',{name:'Modifier mon mot de passe'}));expect(screen.getByRole('alert')).toHaveTextContent('ne correspondent pas');expect(changed).not.toHaveBeenCalled()
 await user.clear(screen.getByLabelText('Confirmer le nouveau mot de passe'));await user.type(screen.getByLabelText('Confirmer le nouveau mot de passe'),'Nouveau-mot-de-passe');await user.click(screen.getByRole('button',{name:'Modifier mon mot de passe'}));await waitFor(()=>expect(changed).toHaveBeenCalledOnce())
})
it('image locale transmise au serveur',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>Response.json({url:'/api/images/11111111-1111-1111-1111-111111111111.png'},{status:201})));const change=vi.fn(),busy=vi.fn();render(<ProjectImage value="" onChange={change} onBusy={busy}/>);
 await userEvent.upload(screen.getByLabelText('Image représentative du projet'),Object.assign(new File(['image'],'photo.png',{type:'image/png'}),{arrayBuffer:async()=>new ArrayBuffer(5)}));await waitFor(()=>expect(change).toHaveBeenCalledWith('/api/images/11111111-1111-1111-1111-111111111111.png'));expect(busy).toHaveBeenLastCalledWith(false)
})

it('échec réseau : message français et possibilité de réessayer',async()=>{
 vi.stubGlobal('fetch',vi.fn().mockRejectedValue(new TypeError('Failed to fetch')));const busy=vi.fn();render(<ProjectImage value="" onChange={vi.fn()} onBusy={busy}/>);
 const file=Object.assign(new File(['image'],'photo.png',{type:'image/png'}),{arrayBuffer:async()=>new ArrayBuffer(5)})
 await userEvent.upload(screen.getByLabelText('Image représentative du projet'),file)
 expect(await screen.findByRole('alert')).toHaveTextContent('Envoi interrompu');expect(busy).toHaveBeenLastCalledWith(false);expect(screen.getByLabelText('Image représentative du projet')).toBeEnabled()
})
it('session expirée : demande de reconnexion',async()=>{
 vi.stubGlobal('fetch',vi.fn(async()=>Response.json({},{status:401})));render(<ProjectImage value="" onChange={vi.fn()} onBusy={vi.fn()}/>);
 await userEvent.upload(screen.getByLabelText('Image représentative du projet'),Object.assign(new File(['image'],'photo.png',{type:'image/png'}),{arrayBuffer:async()=>new ArrayBuffer(5)}));expect(await screen.findByRole('alert')).toHaveTextContent('session a expiré')
})
