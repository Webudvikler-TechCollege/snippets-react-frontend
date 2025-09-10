import { useProductList } from "../../hooks/useProductList"
import { Loader } from "../Loader/Loader"
import { useMemo, useState } from "react"

export const ProductList = () => {
    const { productList, loading, error } = useProductList()
    const [sortDir, setSortDir] = useState('asc')

    console.log(sortDir);
    

    const sorted = useMemo(() => {
        const arr = Array.isArray(productList) ? [...productList] : [];
        return arr.sort((a, b) => {
            const aP = Number(a.price)
            const bP = Number(b.Price)
            if (Number.isNaN(aP) || Number.isNaN(bP)) return 0
            return sortDir === "asc" ? aP - bP : bP - aP
        })
    }, [productList, sortDir])

    if (loading) return <Loader />
    if (error) return <Loader />

    return (
        <>
            <div className="mb-4">
                <label className="text-white mr-2">Sorter:</label>
                <select
                    value={sortDir}
                    onChange={(e) => setSortDir(e.target.value)}
                    className="bg-white p-1 rounded"
                >
                    <option value="asc">Pris: stigende</option>
                    <option value="desc">Pris: faldende</option>
                </select>
            </div>

            {sorted.map(item => {
                const { title, price, imageUrl } = item
                return (
                    <li className="grid grid-cols-3" key={item.id}>
                        <img className="w-30" src={`http://localhost:4000${imageUrl}`} />
                        <div className="text-white">
                            {title}<br />
                            {price}
                        </div>
                    </li>
                )
            })}
        </>
    )
}
