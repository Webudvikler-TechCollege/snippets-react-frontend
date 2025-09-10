import { ContentWrapper } from "../../components/ContentWrapper/ContentWrapper"
import { ApiList } from "../../components/ApiList/ApiList"

export const HomePage = () => {
    return (
        <ContentWrapper title="Velkommen" hidetitle={true} description="Template til React Apps">
            <ApiList />
        </ContentWrapper>
    )
}
