import { useDataList } from "../../hooks/useDataList"
import { Loader } from "../Loader/Loader"

export const ApiList = () => {
    const { dataList, loading, error } = useDataList()

    if (loading) return <Loader />
    if (error) return <Loader />

    return (
        <>
            {dataList.map(item => {
                const { id, title, price, imageUrl } = item
                return (
                    <li className="grid grid-cols-3" key={item.id}>
                        <img className="w-30" src={`http://localhost:4000${imageUrl}`} />
                        <div className="text-white">
                            <Link to={`?id=${id}`}>{title}</Link><br />
                            {price}
                        </div>
                    </li>
                )
            })}
        </>
    )
}
