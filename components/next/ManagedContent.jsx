export default function ManagedContent({ content }) {
  return <div className="space-y-3">{String(content || '').split('\n').map((line,index)=>{
    if(line.startsWith('## ')) return <h2 key={index} className="mt-8 text-2xl font-bold text-slate-900">{line.slice(3)}</h2>
    if(line.startsWith('- ')) return <li key={index} className="ml-5 text-slate-600">{line.slice(2)}</li>
    if(!line.trim()) return <div key={index} className="h-2" />
    return <p key={index} className="leading-7 text-slate-600">{line}</p>
  })}</div>
}
