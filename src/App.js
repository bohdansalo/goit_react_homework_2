import React, { Component } from "react";
import Difficulty from "./Difficulty";
import {
  RecipeGridContainer,
  RecipeItemCard,
  RecipePreviewImage,
  RecipeMainHeading,
  RecipeStatsWrapper,
} from "./RecipeStyles";

class App extends Component {
  state = {
    recipes: [
      {
        id: 3,
        name: "Royal Chicken Biryani",
        difficulty: 3,
        time: 55,
        servings: 4,
        calories: 355,
        img: "https://th.bing.com/th/id/OIP.Yw0kF41mmQMimAivFgOxswHaHa?w=177&h=180&c=7&r=0&o=5&pid=1.7",
      },
      {
        id: 1,
        name: "Golden French Fries",
        difficulty: 0,
        time: 15,
        servings: 2,
        calories: 605,
        img: "https://th.bing.com/th/id/OIP.Z9f2njkvTjskNeLnISlLsQHaEO?w=309&h=180&c=7&r=0&o=5&pid=1.7",
      },
      {
        id: 4,
        name: "Spicy Beef Ramen",
        difficulty: 3,
        time: 30,
        servings: 1,
        calories: 790,
        img: "https://cookingwithcasey.com/assets/images/1737934968289-9me8a8sn.webp",
      },
      {
        id: 2,
        name: "Premium Salmon Burger",
        difficulty: 1,
        time: 25,
        servings: 2,
        calories: 550,
        img: "https://img.freepik.com/premium-photo/teriyaki-salmon-burger-with-grilled-pineapple-lettuce_947794-2395.jpg",
      },
    ],
  };

  render() {
    return (
      <RecipeGridContainer>
        {this.state.recipes.map((data) => (
          <RecipeItemCard key={data.id} isHard={data.difficulty === 3}>
            <RecipePreviewImage src={data.img} alt={data.name} />
            <RecipeMainHeading>{data.name}</RecipeMainHeading>

            <RecipeStatsWrapper>
              <span>{data.time} min</span>
              <span>{data.servings} serv.</span>
              <span>{data.calories} cal</span>
            </RecipeStatsWrapper>

            <Difficulty difficulty={data.difficulty} />
          </RecipeItemCard>
        ))}
      </RecipeGridContainer>
    );
  }
}

export default App;
