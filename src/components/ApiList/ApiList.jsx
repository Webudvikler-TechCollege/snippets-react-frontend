import { useMemo, useState } from "react";
import { useDataList } from "../../hooks/useDataList"
import { Loader } from "../Loader/Loader"

export const ApiList = () => {
    const { dataList, loading, error } = useDataList()
    const [sortKey, setSortKey] = useState("favo");

    // "sorted" beregnes ud fra data + valgt sortering.
    // useMemo gør at vi kun sorterer igen når data eller sortKey ændrer sig (bedre performance)   
    const sorted = useMemo(() => {
        // Lav en kopi så vi ikke ødelægger original data
        const arr = Array.isArray(dataList) ? [...dataList] : [];

        return arr.sort((a, b) => {
            const aFavo = Number(a.numFavorites)
            const bFavo = Number(b.numFavorites)
            const aPrice = Number(a.price)
            const bPrice = Number(b.price)
            if (Number.isNaN(aPrice) || Number.isNaN(bPrice)) return 0

            switch (sortKey) {
                case "favo":
                default:
                    // Pris stigende
                    return bFavo - aFavo
                    break;
                case "priceAsc":
                    // Pris stigende
                    return aPrice - bPrice
                    break;
                case "priceDesc":
                    // Pris faldende
                    return bPrice - aPrice
                    break;
                case "alpha":
                    // Alfabetisk sortering efter titel (dansk locale for æ/ø/å)
                    return String(a.title ?? "").localeCompare(String(b.title ?? ""))
                    break;
            }

        })
    })

    if (loading) return <Loader />
    if (error) return <Loader />

    return (
        <>
            <div className="mb-4">
                <label className="text-white mr-2">Sorter:</label>
                <select
                    value={sortKey}
                    onChange={(e) => setSortKey(e.target.value)}
                    className="bg-white p-1 rounded"
                >
                    <option value="favo">Mest populære</option>
                    <option value="priceAsc">Pris: stigende</option>
                    <option value="priceDesc">Pris: faldende</option>
                    <option value="alpha">Alfabetisk</option>
                </select>
            </div>

            {sorted.map(item => {
                const { id, title, price, imageUrl, numFavorites } = item
                return (
                    <li className="grid grid-cols-3" key={id}>
                        <img className="w-30" src={`http://localhost:4000${imageUrl}`} />
                        <div className="text-white">
                            {title}<br />
                            Pris: {price}<br />
                            Num likes: {numFavorites}
                        </div>
                    </li>
                )
            })}
        </>
    )
}
