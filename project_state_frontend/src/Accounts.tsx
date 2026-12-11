import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { api } from './managementApi'
import type { User } from './managementApi'
const errorMessage=(e:unknown)=>e instanceof Error?e.message:'Connexion impossible.'
export function Accounts({onPasswordChanged}:{onPasswordChanged:()=>void}) {
 const [users,setUsers]=useState<User[]>([]),[error,setError]=useState(''),[success,setSuccess]=useState(''),[busy,setBusy]=useState(false)
 useEffect(()=>{api<{users:User[]}>('/admin/accounts').then(r=>setUsers(r.users)).catch(e=>setError(errorMessage(e)))},[])
 async function submit(e:FormEvent<HTMLFormElement>,passwordChange=false){
  e.preventDefault();const form=e.currentTarget,data=new FormData(form);setError('');setSuccess('')
  const password=String(data.get(passwordChange?'newPassword':'password')||'')
  if(password!==data.get('confirmation')){setError('Les deux mots de passe ne correspondent pas.');return}
  setBusy(true)
  try {
   if(passwordChange){await api('/admin/password','PUT',{currentPassword:data.get('currentPassword'),newPassword:password});form.reset();onPasswordChanged()}
   else {await api('/admin/accounts','POST',{name:data.get('name'),email:data.get('email'),password});form.reset();setSuccess('Le compte administrateur a été créé.');setUsers((await api<{users:User[]}>('/admin/accounts')).users)}
  }catch(e){setError(errorMessage(e))}finally{setBusy(false)}
 }
 return <><a className="back-link" href="#/admin">← Tableau de bord</a><h1>Gestion des comptes</h1><p>Les administrateurs peuvent gérer tous les projets et créer des comptes d’équipe.</p>{error&&<p className="alert error" role="alert">{error}</p>}{success&&<p className="alert success" role="status">{success}</p>}<div className="accounts-grid"><form onSubmit={e=>submit(e)}><h2>Créer un administrateur</h2><label>Nom<input name="name" required maxLength={120} autoComplete="name"/></label><label>Adresse courriel<input name="email" type="email" required maxLength={254} autoComplete="off"/></label><label>Mot de passe initial<input name="password" type="password" required minLength={12} maxLength={256} autoComplete="new-password"/></label><label>Confirmer le mot de passe initial<input name="confirmation" type="password" required minLength={12} maxLength={256} autoComplete="new-password"/></label><p className="muted">12 caractères minimum. Communiquez les identifiants au nouvel administrateur ; aucun courriel automatique n’est envoyé.</p><button disabled={busy}>Créer le compte</button></form><form onSubmit={e=>submit(e,true)}><h2>Modifier mon mot de passe</h2><label>Mot de passe actuel<input name="currentPassword" type="password" required maxLength={256} autoComplete="current-password"/></label><label>Nouveau mot de passe<input name="newPassword" type="password" required minLength={12} maxLength={256} autoComplete="new-password"/></label><label>Confirmer le nouveau mot de passe<input name="confirmation" type="password" required minLength={12} maxLength={256} autoComplete="new-password"/></label><p className="muted">Après modification, vos sessions seront fermées. Reconnectez-vous avec votre nouveau mot de passe.</p><button disabled={busy}>Modifier mon mot de passe</button></form></div><section className="steps-editor"><h2>Administrateurs</h2><ul>{users.map(u=><li key={u.id}><strong>{u.name}</strong> — {u.email}</li>)}</ul></section></>
}
export function ProjectImage({value,onChange,onBusy}:{value:string;onChange:(value:string)=>void;onBusy:(busy:boolean)=>void}) {
 const [busy,setBusy]=useState(false),[error,setError]=useState('')
 async function upload(file?:File){
  if(!file)return;setError('')
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024){setError('Choisissez une image PNG, JPEG ou WebP de 5 Mo maximum.');return}
  setBusy(true);onBusy(true)
  try {
   // Read a stable snapshot before sending; do not stream a live disk-backed File.
   let bytes:ArrayBuffer
   try { bytes=await file.arrayBuffer() } catch { throw new Error('Impossible de lire cette image. Copiez-la dans un dossier local, puis sélectionnez-la à nouveau.') }
   let response:Response
   try { response=await fetch('/api/admin/images',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/octet-stream','X-Lab-Request':'1'},body:bytes,signal:AbortSignal.timeout(60000)}) }
   catch { throw new Error('Envoi interrompu : le serveur est injoignable ou la connexion a été coupée. Vérifiez que le backend et le frontend sont démarrés, puis réessayez.') }
   if(response.status===401)throw new Error('Votre session a expiré. Reconnectez-vous avant de charger une image.')
   if(response.status===404)throw new Error('Le serveur ne propose pas encore le chargement d’images. Redémarrez le backend, puis réessayez.')
   if(response.status===413)throw new Error('Cette image dépasse la limite de 5 Mo.')
   let result
   try { result=await response.json() } catch { throw new Error('Le serveur a renvoyé une réponse illisible. Vérifiez le terminal du backend et réessayez.') }
   if(!response.ok)throw new Error(result.error?.message||'Téléversement impossible.')
   if(typeof result.url!=='string'||!/^\/api\/images\/[a-f0-9-]{36}\.(png|jpg|webp)$/.test(result.url))throw new Error('Le serveur a renvoyé une adresse d’image invalide.')
   onChange(result.url)
  }catch(e){setError(errorMessage(e))}finally{setBusy(false);onBusy(false)}
 }
 return <div className="image-picker"><label>Image représentative du projet<input type="file" accept="image/png,image/jpeg,image/webp" disabled={busy} onChange={e=>{void upload(e.target.files?.[0]);e.target.value=''}}/></label><p className="muted">PNG, JPEG ou WebP · 5 Mo maximum. Enregistrez le projet pour conserver votre choix.</p>{busy&&<p role="status">Téléversement de l’image…</p>}{error&&<p role="alert" className="alert error">{error}</p>}{value&&<><img className="image-preview" src={value} alt="Aperçu de l’image du projet"/><button className="secondary" type="button" disabled={busy} onClick={()=>onChange('')}>Retirer l’image</button></>}<label>Ou utiliser une adresse HTTPS<input type="url" placeholder="https://…" disabled={busy} value={value.startsWith('/api/images/')?'':value} onChange={e=>onChange(e.target.value)}/></label></div>
}
