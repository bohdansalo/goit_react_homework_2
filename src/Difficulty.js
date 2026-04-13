import React, { Component } from "react";
import {
  RecipeDifficultySection,
  RecipeDifficultyLevelList,
  RecipeDifficultyLevelBadge,
} from "./RecipeStyles";

class Difficulty extends Component {
  render() {
    const { difficulty } = this.props;

    return (
      <RecipeDifficultySection>
        <span>Difficulty</span>
        <RecipeDifficultyLevelList>
          <RecipeDifficultyLevelBadge active={difficulty === 0}>
            Easy
          </RecipeDifficultyLevelBadge>
          <RecipeDifficultyLevelBadge active={difficulty === 1}>
            Medium
          </RecipeDifficultyLevelBadge>
          <RecipeDifficultyLevelBadge active={difficulty === 3}>
            Hard
          </RecipeDifficultyLevelBadge>
        </RecipeDifficultyLevelList>
      </RecipeDifficultySection>
    );
  }
}

export default Difficulty;
