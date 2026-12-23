# 🎬 StreamVibe – Movie & TV Show Discovery Platform

StreamVibe is a modern and responsive TV show discovery platform built with React.js and the TVMaze API. Users can explore TV shows, search for their favorite shows, view detailed information, discover actors, manage their personal watchlist, and rate shows.

## 🚀 Features

- **Modern UI:** Clean and attractive streaming-platform design.
- **TVMaze API Integration:** Fetch real TV show information.
- **Explore Shows:** Browse dynamically loaded TV shows.
- **Search Functionality:** Search TV shows by name.
- **Genre Filtering:** Filter shows by genre.
- **Show Details:** View individual show information.
- **Cast & Actors:** Explore actors and their characters.
- **My Watchlist:** Add and remove favorite shows.
- **React Context API:** Manage watchlist and ratings globally.
- **LocalStorage Persistence:** Save watchlist and ratings even after refreshing the browser.
- **Star Rating System:** Rate shows from 1 to 5 stars.
- **Dynamic Watchlist Count:** Display saved shows in the navbar.
- **React Router:** Navigate between Home, Show Details, and Watchlist pages.
- **Loading & Error States:** Display appropriate messages while fetching API data.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Hooks (`useState`, `useEffect`, `useContext`)
- React Context API
- React Router DOM
- LocalStorage
- TVMaze REST API
- Fetch API
- Vite

## 🌐 API Integration

StreamVibe uses the free TVMaze API.

**All Shows**
```text
https://api.tvmaze.com/shows
```

**Search Shows**
```text
https://api.tvmaze.com/search/shows?q=batman
```

**Individual Show Details**
```text
https://api.tvmaze.com/shows/1
```

**Show Cast**
```text
https://api.tvmaze.com/shows/1/cast
```

## 💾 Data Persistence

StreamVibe uses browser LocalStorage to preserve user data.

- Watchlist shows are saved under the `watchlist` key.
- User ratings are saved under the `ratings` key.
- Saved data remains available after a browser refresh.

## 📸 Project Screenshots

Add screenshots of the following sections:

- Home Page
- Show Details Page
- My Watchlist Page
- Star Rating Feature
- Mobile Responsive View

## ⚙️ Installation & Setup

**1. Clone the repository**

```bash
git clone https://github.com/maharhameed4-tech/streamvibe.git
```

**2. Open the project folder**

```bash
cd streamvibe
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open in your browser**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

**6. Create a production build**

```bash
npm run build
```

## 📂 Project Structure

```text
streamvibe/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── ShowCard.jsx
│   │   ├── ShowRow.jsx
│   │   ├── ShowModal.jsx
│   │   ├── ShowPage.jsx
│   │   └── StarRating.jsx
│   ├── context/
│   │   └── WatchlistContext.jsx
│   ├── pages/
│   │   └── WatchlistPage.jsx
│   ├── data/
│   │   └── shows.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 🎯 Learning Objectives

This project demonstrates practical knowledge of:

- React component architecture
- State management using React Hooks
- React Context API
- Reusable components
- REST API integration
- Fetch API and asynchronous JavaScript
- React Router and dynamic routes
- Search and filtering functionality
- Conditional rendering
- Loading and error handling
- Dynamic lists using `map()`
- Array methods such as `filter()` and `includes()`
- LocalStorage data persistence
- Responsive CSS design

## 👨‍💻 Developer

**Abdul Hameed**

- GitHub: https://github.com/maharhameed4-tech
- Project Repository: https://github.com/maharhameed4-tech/streamvibe

---

⭐ If you like this project, feel free to explore the repository and share your feedback!

**Built with ❤️ using React.js**