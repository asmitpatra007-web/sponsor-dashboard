function Navbar({sponsors}){
    return(
        <div className="flex justify-between items-center bg-slate-900 h-16 border border-slate-800">
            <div className="font-bold text-white ml-10 text-2xl ">
                HackOdisha 2026-Sponsors 
            </div>
            <div className="text-white flex justify-center items-center gap-2 mr-7 opacity-85">
                <div>{sponsors.length} </div>
                <div>Sponsors </div> 
            </div>
        </div>
    )
}
export default Navbar;