import styled from "styled-components";

export const RecipeGridContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;
  padding: 40px;
`;

export const RecipeItemCard = styled.div`
  width: 330px;
  background: #ffffff;
  border-radius: 24px;
  padding: 24px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.04);
`;

export const RecipePreviewImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 18px;
`;

export const RecipeMainHeading = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  text-align: center;
  margin: 20px 0;
`;

export const RecipeStatsWrapper = styled.div`
  display: flex;
  justify-content: space-around;
  margin-bottom: 24px;
  font-size: 0.85rem;
  color: #757575;
`;

export const RecipeDifficultySection = styled.div`
  background-color: #fcf4e7;
  border-radius: 20px;
  padding: 15px;

  span {
    display: block;
    font-weight: 700;
    margin-bottom: 12px;
  }
`;

export const RecipeDifficultyLevelList = styled.div`
  display: flex;
  gap: 6px;
`;

export const RecipeDifficultyLevelBadge = styled.div`
  flex: 1;
  text-align: center;
  padding: 10px 0;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 700;
  background: ${({ active }) => (active ? "#EF7874" : "white")};
`;
