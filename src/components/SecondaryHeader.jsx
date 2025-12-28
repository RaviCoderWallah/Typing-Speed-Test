const SecondaryHeader = () => {
    return (
        <div className="py-4 max-w-6xl mx-auto flex justify-between items-center border-b border-neutral-600">
            <div className="flex gap-4 items-center">
                <p className="text-neutral-400 border-r-2 border-neutral-600 pr-6">WPM: <span className="text-xl font-semibold text-white">{40}</span></p>
                <p className="text-neutral-400 border-r-2 border-neutral-600 pr-6">Accuracy: <span className="text-xl font-semibold text-(--red-500)">{94}% </span></p>
                <p className="text-neutral-400">Time: <span className="text-xl font-semibold text-(--yellow-400)">0:46</span> </p>
            </div>
            <div className="flex gap-4 items-center">
                <div className="border-r-2 border-neutral-600 pr-6 flex items-center gap-2">
                    <p className="text-neutral-400">Difficulity: </p>
                    <span className="p-1 outline-1 outline-neutral-400 rounded-sm">Easy</span>
                    <span className="p-1 outline-1 outline-neutral-400 rounded-sm">Medium</span>
                    <span className="p-1 outline-1 outline-neutral-400 rounded-sm">Hard</span>
                </div>
                <div className="flex items-center gap-2">
                    <p className="text-neutral-400">Mode: </p>
                    <span className="p-1 outline-1 outline-neutral-400 rounded-sm">Timed (60s)</span>
                    <span className="p-1 outline-1 outline-neutral-400 rounded-sm">Passage</span>
                </div>
            </div>
        </div>
    )
}

export default SecondaryHeader