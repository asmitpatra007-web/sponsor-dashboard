function Filter({ search, setSearch, activeTier, setActiveTier }){
    return(
        <div className="mt-12">
            <div className="flex justify-between items-center">
                <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder=" Search sponsors by name..." className="bg-slate-400 ml-4 rounded-sm w-[450px] h-10 border border-blue-400" />
                <button onClick={() => setActiveTier("all")} className={`rounded-sm w-16 h-8 border border-blue-400 hover:opacity-75 hover:cursor-pointer font-semibold ${activeTier === "all" ? "bg-blue-500 " : "bg-slate-400"}`}>All</button>
                <button onClick={() => setActiveTier("platinum")} className={`rounded-sm w-28 h-8 border border-blue-400 hover:opacity-75 hover:cursor-pointer font-semibold ${activeTier === "platinum" ? "bg-blue-300" : "bg-slate-400"}`}>Platinum</button>
                <button onClick={() => setActiveTier("gold")} className={`rounded-sm w-28 h-8 border border-blue-400 hover:opacity-75 hover:cursor-pointer font-semibold ${activeTier === "gold" ? "bg-yellow-200" : "bg-slate-400"}`}>Gold</button>
                <button onClick={() => setActiveTier("silver")} className={`rounded-sm w-28 h-8 mr-5 border border-blue-400 hover:opacity-75 hover:cursor-pointer font-semibold ${activeTier === "silver" ? "bg-[#C0C0C0]" : "bg-slate-400"}`}>Silver</button>
                <button onClick={() => setActiveTier("in-kind")} className={`rounded-sm w-28 h-8 mr-5 border border-blue-400 hover:opacity-75 hover:cursor-pointer font-semibold ${activeTier === "in-kind" ? "bg-green-200" : "bg-slate-400"}`}>In Kind</button>
            </div>
        </div>
    )
}
export default Filter;