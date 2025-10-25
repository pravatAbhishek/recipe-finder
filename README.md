# Recipe Finder 🍳

A beautiful and responsive web application to search and explore delicious recipes from around the world.

## Features ✨

- **Recipe Search** - Search for recipes by name or ingredient
- **Recipe Cards** - Browse recipes in an elegant card layout (4 cards per row)
- **Detailed View** - Click any recipe to view full details including:
  - High-quality recipe image
  - Complete ingredients list with measurements
  - Step-by-step cooking instructions
  - Recipe category and cuisine type
  - Video tutorial link (when available)
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations** - Beautiful modal transitions and hover effects

## Technologies Used 💻

- **HTML5** - Structure and content
- **CSS3** - Styling with Grid, Flexbox, and animations
- **JavaScript (ES6+)** - Dynamic functionality and API integration
- **TheMealDB API** - Recipe data source

## How to Use 🚀

1. **Clone or download** this repository
2. Open `index.html` in your web browser
3. **Search for recipes** by typing in the search bar
4. **Click on any recipe card** to view detailed information
5. **Close the modal** by clicking the X button, clicking outside, or pressing ESC

## API Reference 🔌

This project uses [TheMealDB API](https://www.themealdb.com/api.php):
- Search endpoint: `https://www.themealdb.com/api/json/v1/1/search.php?s={query}`
- Lookup endpoint: `https://www.themealdb.com/api/json/v1/1/lookup.php?i={id}`

## Features in Detail 📋

### Search Functionality
- Real-time recipe search
- Displays results in a responsive grid
- Shows "No recipes found" for invalid searches

### Recipe Modal
- Centered overlay with smooth animations
- Displays complete recipe information
- Scrollable for long recipes
- Multiple close options (button, overlay click, ESC key)

### Responsive Design
- 4 cards per row on desktop
- Adapts to tablets and mobile devices
- Optimized for all screen sizes

## Browser Support 🌐

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## Future Enhancements 🔮

- Filter by category/cuisine
- Save favorite recipes
- Print recipe functionality
- Share recipe on social media
- Add recipe ratings and reviews

## Credits 👏

- Recipe data provided by [TheMealDB](https://www.themealdb.com/)
- Font: [Outfit](https://fonts.google.com/specimen/Outfit) from Google Fonts

## License 📄

This project is open source and available for personal and educational use.
