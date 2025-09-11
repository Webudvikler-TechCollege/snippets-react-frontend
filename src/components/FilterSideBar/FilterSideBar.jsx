import { useFilter } from "../../providers/FilterProvider"

export const FilterSideBar = () => {
    const { 
            isSugarFree, 
            setIsSugarFree,
            price, 
            setPrice
         } = useFilter()

    return (
        <div>
            <div className="mb-5">
                <label>Pris: {price}</label>
                <input
                    type="range"
                    min="0"
                    max="30"
                    step="5"
                    name="price" 
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                />
            </div>
            <div className="flex gap-2 mb-5">
                <input
                    type="checkbox" 
                    name="isSugarFree" 
                    checked={isSugarFree}
                    value="1" 
                    onChange={(e) => setIsSugarFree(e.currentTarget.checked)}
                />
                <label className={isSugarFree ? 'text-green-400' : 'text-red-500'}>Sukkerfri</label>
            </div>
        </div>
    )
}
