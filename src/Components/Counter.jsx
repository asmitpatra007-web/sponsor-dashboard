function Counter({sponsors}) {
  const totalFunds = sponsors.reduce((sum, s) => sum + s.amount, 0);
  const platinum = sponsors.filter((s) => s.tier === "platinum").length;
  const gold = sponsors.filter((s) => s.tier === "gold").length;
  const silver = sponsors.filter((s) => s.tier === "silver"||s.tier==="in-kind").length;
  return (
    <div className="flex justify-between items-center mt-7" >
      <div className="bg-slate-500 rounded-md ml-3 h-24 w-full border border-blue-400">
        <div className="font-bold ml-2 text-2xl mb-3 text-mist-100">Total Funds Secured</div>
        <div className="ml-2 text-2xl font-semibold">₹{totalFunds.toLocaleString()}</div>
      </div>
      <div className="bg-slate-500 rounded-md h-24 w-full m-5 border border-blue-400">
        <div className="font-bold ml-2 text-2xl mb-3 text-mist-100">Platinum Sponsors</div>
        <div className="ml-2 text-2xl font-semibold">{platinum}</div>
      </div>
      <div className="bg-slate-500 rounded-md h-24 w-full border border-blue-400">
        <div className="font-bold ml-2 text-2xl mb-3 text-mist-100">Gold Sponsors</div>
        <div className="ml-2 text-2xl font-semibold">{gold}</div>
      </div>
      <div className="bg-slate-500 rounded-md mr-3 h-24 w-full ml-5 border border-blue-400">
        <div className="font-bold ml-2 text-2xl mb-3 text-mist-100">Silver Sponsors+In Kind</div>
        <div className="ml-2 text-2xl font-semibold">{silver}</div>
      </div>
      
    </div>
  );
}
export default Counter;
