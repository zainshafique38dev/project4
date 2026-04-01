import styled from 'styled-components';
import {BASE_URL,Button,Container} from "../../App";
const SearchResult = ({ data: foods }) => {
    return (
        <FoodCardContainer>
          <Container>
              <FoodCards>{
                foods?.map((food) => <FoodCard key={food.name}>
                    <div className="food_image">
                        <img src={"/fd"} />
                    </div>
                </FoodCard>)}</FoodCards>
          </Container>
        </FoodCardContainer>
    )
}

export default SearchResult;

const FoodCardContainer = styled.section`
height: calc(100vh - 210px);
background-image: url("/bg.png");
background-size: cover;
`;

const FoodCards = styled.div``;x
const FoodCard = styled.div`
width: 340px;
height: 167px;
border: 0.66px solid;

border-image-source: radial-gradient(80.38% 222.5% at -13.75% -12.36%, #98F9FF 0%, rgba(255, 255, 255, 0) 100%),
radial-gradient(80.69% 208.78% at 108.28% 112.58%, #EABFFF 0%, rgba(135, 38, 183, 0) 100%);


background: url(.png), radial-gradient(90.16% 143.01% at 15.32% 21.04%, rgba(165,239,255,0.2) 0%,08%,rgba(78,144,213,0) 100%);
background-blend-mode: overlay, normal;
backdrop-filter: blur(13.1842px);
border-radius: 20px;
display: flex;
padding: 8px;

.food_info{
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: end;
    h3{
        margin-top: 8px;
        font: 16px;
        font-weight: 500;
    }
    p{
        margin-top: 4px;
        font-size: 12px;
    }
}
`;
