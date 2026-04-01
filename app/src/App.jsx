import { useEffect, useState } from 'react';
import styled from 'styled-components';
import SearchResult from './components/SearchResults/SearchResult';

export const BASE_URL = "http://localhost:9000";

const App = () => {
  const [data, setData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedBtn, setSelectedBtn] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const searchFood = (e) => {
    const searchValue = e.target.value.toLowerCase();
    setSearchQuery(searchValue);

    if (searchValue === "") {
      setFilteredData(data);
      return;
    }

    const filteredFoods = data?.filter((food) =>
      food.name.toLowerCase().includes(searchValue)
    );
    setFilteredData(filteredFoods);
  };

  const filterFood = (type) => {
    setSelectedBtn(type);

    if (type === "all") {
      setFilteredData(data);
      return;
    }

    const filteredFoods = data?.filter((food) =>
      food.type.toLowerCase() === type.toLowerCase()
    );
    setFilteredData(filteredFoods);
  };

  useEffect(() => {
    const fetchFoodData = async () => {
      try {
        setLoading(true);
        const response = await fetch(BASE_URL);
        const json = await response.json();
        setData(json);
        setFilteredData(json);
        setLoading(false);
      } catch (error) {
        setError("Unable to fetch data");
        setLoading(false);
      }
    };
    fetchFoodData();
  }, []);

  if (error) return <div>{error}</div>;
  if (loading) return <div>loading.....</div>;

  return (
   <>
    <Container>
      <TopContainer>
        <div className="logo">
          <img src="/Foody Zone.svg" alt="Foody Zone" />
        </div>
        <div className="search">
          <input 
            placeholder="Search Food" 
            value={searchQuery}
            onChange={searchFood}
          />
        </div>
      </TopContainer>
      <FilterContainer>
        <Button 
          onClick={() => filterFood("all")}
          className={selectedBtn === "all" ? "active" : ""}
        >
          All
        </Button>
        <Button 
          onClick={() => filterFood("breakfast")}
          className={selectedBtn === "breakfast" ? "active" : ""}
        >
          Breakfast
        </Button>
        <Button 
          onClick={() => filterFood("lunch")}
          className={selectedBtn === "lunch" ? "active" : ""}
        >
          Lunch
        </Button>
        <Button 
          onClick={() => filterFood("dinner")}
          className={selectedBtn === "dinner" ? "active" : ""}
        >
          Dinner
        </Button>
      </FilterContainer>
    </Container>
      <SearchResult data={filteredData} /></>
  );
};

 export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const TopContainer = styled.section`
  min-height: 140px;
  display: flex;
  justify-content: space-between;
  padding: 16px;
  align-items: center;

  .search {
    input {
      background-color: transparent;
      border: 1px solid red;
      color: white;
      border-radius: 5px;
      height: 40px;
      font-size: 16px;
      padding: 0 10px;
    }
  }
`;

const FilterContainer = styled.section`
  display: flex;
  justify-content: center;
  gap: 12px;
  padding-bottom: 40px;
`;

export const Button = styled.button`
  background: #ff4343;
  border-radius: 5px;
  padding: 6px 12px;
  border: none;
  color: white;
  cursor: pointer;
  &.active {
    background-color: #fff;
    color: #ff4343;
  }
  cursor: pointer;
  &.active {
    background: #ff0000;
    box-shadow: 0 0 10px rgba(255, 0, 0, 0.5);
  }
  &:hover {
    background: #ff0000;
  }
`;

export default App;
