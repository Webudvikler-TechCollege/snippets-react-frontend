import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper"
import { FilterList } from "../../components/FilterList/FilterList"
import { FilterSideBar } from "../../components/FilterSideBar/FilterSideBar"

export const ProductPage = () => {

    return (
        <ContentWrapper
            title="Produkter"
            hidetitle={false}
            description="Se vores fine produkter"
        >
            <div className="flex gap-10">
                <div className="w-50">
                    <FilterSideBar />
                </div>                
                <div className="w-full">
                    <FilterList />
                </div>
            </div>
        </ContentWrapper>
    )
}
