'use client'

import { useState } from 'react'
import { site } from '@/lib/site'

export default function BookingForm({ services }) {
  const [sent,setSent]=useState(false)
  const [form,setForm]=useState({service:'',name:'',phone:'',email:'',date:'',address:'',notes:''})
  const submit=async(event)=>{
    event.preventDefault()
    const selected=services.find(item=>item._id===form.service)
    try { await fetch(`${site.api}/bookings`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:form.name,phone:form.phone,email:form.email,address:form.address,package:form.service,packageTitle:selected?.title,serviceTitle:selected?.title,preferredDate:form.date,notes:form.notes,totalAmount:selected?.price||0})}) } catch {}
    setSent(true)
  }
  if(sent)return <div className="rounded-3xl bg-teal-50 p-10 text-center"><h2 className="text-2xl font-bold">Care request received</h2><p className="mt-3 text-slate-600">A BookMyCareMate coordinator will contact you to confirm the patient requirement and availability.</p></div>
  return <form onSubmit={submit} className="grid min-w-0 gap-5 rounded-3xl bg-white p-5 shadow-xl sm:p-8">
    <select required value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="min-w-0 rounded-xl border p-3"><option value="">Choose a healthcare service</option>{services.map(item=><option key={item._id} value={item._id}>{item.title}</option>)}</select>
    <div className="grid min-w-0 gap-5 sm:grid-cols-2"><input required placeholder="Contact name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="min-w-0 rounded-xl border p-3" /><input required placeholder="Phone number" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} className="min-w-0 rounded-xl border p-3" /></div>
    <div className="grid min-w-0 gap-5 sm:grid-cols-2"><input required type="email" placeholder="Email address" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="min-w-0 rounded-xl border p-3" /><input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} className="min-w-0 rounded-xl border p-3" /></div>
    <textarea placeholder="Service address" value={form.address} onChange={e=>setForm({...form,address:e.target.value})} className="rounded-xl border p-3" rows="2" /><textarea placeholder="Patient condition and care requirement" value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})} className="rounded-xl border p-3" rows="4" /><button className="rounded-xl bg-primary py-4 font-bold text-white">Submit Care Request</button>
  </form>
}
