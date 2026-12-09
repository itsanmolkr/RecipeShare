# Testing

## Automated unit tests
Run `node tests/test-utils.js`. They cover `esc()`, `filterRecipes()`, `passwordsMatch()`, the `store` helper and the integrity of the sample data (8 tests).

## Manual test cases (open index.html in a browser)
| # | Page | Steps | Expected result |
|---|---|---|---|
| 1 | Home | Open `index.html` | Hero, category chips and 4 recipe cards appear |
| 2 | Home | Click the "Dessert" chip | Browse opens with only dessert recipes |
| 3 | Browse | Type "paneer" in search | Only Paneer Butter Masala is shown |
| 4 | Browse | Type "zzzz" | "No recipes match your search" message |
| 5 | Browse | Choose a category, then clear the search | Only recipes of that category appear |
| 6 | Card | Click the heart | Heart turns red; recipe appears on Favorites |
| 7 | Favorites | Click a red heart | Recipe disappears from the list |
| 8 | Recipe Details | Open `recipe.html?id=999` | "Recipe not found" with a back link |
| 9 | Register | Enter different passwords | "Passwords do not match." message |
| 10 | Register | Enter valid details | Redirects to Profile showing the name |
| 11 | Add Recipe | Submit while logged out | Message asking the user to log in |
| 12 | Add Recipe | Submit a full form while logged in | Recipe appears on My Recipes and Browse |
| 13 | Add Recipe | Enter `<b>x</b>` as the title | Shown as plain text, not bold |
| 14 | Admin | Delete a user-added recipe | It is removed and the stats update |
| 15 | Layout | Resize to phone width (F12 device toolbar) | Layout stacks into one column, no sideways scrolling |
