function Cards({ sponsor }) {
  const tierColors = {
    platinum: "bg-blue-200 text-blue-800",
    gold: "bg-yellow-200 text-yellow-800",
    silver: "bg-gray-200 text-gray-800",
    "in-kind": "bg-green-200 text-green-800",
  }
  return (
    <div className="bg-slate-800 rounded-xl p-4 border border-slate-600">
      <div className="mb-3">
        <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${tierColors[sponsor.tier]}`}>
          {sponsor.tier}
        </span>
      </div>
      <div className="text-white font-semibold text-lg mb-1">{sponsor.name}</div>
      <div className="text-slate-400 text-sm mb-4">{sponsor.industry}</div>
      <div className="border-t border-slate-600 pt-3 flex justify-between items-center">
        <div>
          <div className="text-slate-400 text-xs">Contribution</div>
          <div className="text-white font-bold">
            {sponsor.tier === "in-kind"
              ? "In-kind"
              : `₹${sponsor.amount.toLocaleString()}`}
          </div>
        </div>
      </div>
    </div>
  )
}
export default Cards