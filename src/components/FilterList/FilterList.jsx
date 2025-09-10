import { useMemo, useState } from "react";
import { useDataList } from "../../hooks/useDataList"
import { Loader } from "../Loader/Loader"
import { useFilter } from "../../providers/FilterProvider";

export const FilterList = () => {
    const { dataList } = useDataList()
    const { price, isSugarFree } = useFilter()


    const filtered = useMemo(() => {
        return dataList.filter(d => {  
            const priceOk = Number(d.price) === price
            const sugarOk = !isSugarFree || d.isSugarFree === true;
            return priceOk && sugarOk;
        })
    }, [dataList, price, isSugarFree])

    return (
        <ul>
            {filtered.map(item => {
                
                const { id, name, price, isSugarFree } = item
                return (
                    <li key={id} className="border-b">
                        <div className="text-white">
                            <strong>{name}</strong><br />
                            {isSugarFree && (
                                <>
                                <span>Sukkerfri</span><br />
                                </>
                            )}
                            Pris: {price}<br />
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}
