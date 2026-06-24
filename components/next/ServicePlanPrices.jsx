export default function ServicePlanPrices({ service, compact = false }) {
  const type = service.pricingType || 'per-day'
  const perDay = Number(service.perDayPrice || (['per-day', 'both'].includes(type) ? service.price : 0))
  const monthly = Number(service.monthlyPrice || 0)
  const plans = []

  if (type === 'per-visit') plans.push(['Per visit', Number(service.price || 0)])
  if (['per-day', 'both'].includes(type) && perDay) plans.push(['Per day', perDay])
  if (['monthly', 'both'].includes(type) && monthly) plans.push(['Monthly', monthly])
  if (!plans.length) plans.push(['Starting from', Number(service.price || 0)])

  return <div className={`grid gap-2 ${compact && plans.length > 1 ? 'grid-cols-2' : ''}`}>
    {plans.map(([label, price]) => <div key={label} className="rounded-xl border border-primary/15 bg-primary/5 px-3 py-2">
      <p className="text-[10px] font-bold uppercase tracking-wide text-primary">{label}</p>
      <p className={`${compact ? 'text-base' : 'text-2xl'} mt-1 font-bold text-slate-900`}>₹{price.toLocaleString('en-IN')}</p>
    </div>)}
  </div>
}
