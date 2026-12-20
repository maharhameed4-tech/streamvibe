# 🎬 StreamVibe – Movie & TV Show Discovery Platform

StreamVibe is a modern and responsive movie and TV show discovery platform built with React.js. Users can explore TV shows, search for their favorite shows, view detailed information, discover actors, and manage their personal watchlist.

The application uses the **TVMaze API** to fetch real-time show information.

## 🚀 Features

- **Modern UI:** Clean and attractive streaming-platform design.
- **TVMaze API Integration:** Fetch real TV shows from the TVMaze API.
- **Explore Shows:** Browse dynamically loaded TV shows.
- **Search Functionality:** Search TV shows by name.
- **Genre Filtering:** Filter shows by genre.
- **Individual Show Details:** View detailed information about each show.
- **Show Ratings:** Display show ratings, release year, and status.
- **Cast & Actors:** Explore actors and their character names.
- **My Watchlist:** Add and remove favorite shows.
- **Dynamic Watchlist Count:** Display saved shows in the navbar.
- **React Router:** Navigate between the homepage and individual show pages.
- **Refresh Support:** Individual show pages load correctly after browser refresh.
- **Loading & Error States:** Display appropriate messages while fetching API data.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.

## 🛠️ Technologies Used

- React.js
- JavaScript (ES6+)
- HTML5
- CSS3
- React Hooks (`useState`, `useEffect`)
- React Router DOM
- TVMaze REST API
- Fetch API
- Vite

## 🌐 API Integration

StreamVibe uses the free TVMaze API.

**All Shows:**
`https://api.tvmaze.com/shows`

**Search Shows:**
`https://api.tvmaze.com/search/shows?q=batman`

**Individual Show Details:**
`https://api.tvmaze.com/shows/1`

**Show Cast:**
`https://api.tvmaze.com/shows/1/cast`

## 📸 Project Screenshots

Add your project screenshots here:

<!-- Upload screenshots to your GitHub repository and add their image paths below. -->

## ⚙️ Installation & Setup

Follow these steps to run StreamVibe locally.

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
│   │   └── ShowPage.jsx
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
- State management with React Hooks
- API integration using Fetch API
- Working with REST APIs
- React Router and dynamic routes
- Dynamic search functionality
- Conditional rendering
- Loading and error handling
- Rendering dynamic lists using `map()`
- Array methods such as `filter()` and `includes()`
- Responsive CSS design

## 👨‍💻 Developer

**Abdul Hameed**

- GitHub: [maharhameed4-tech](https://github.com/maharhameed4-tech)
- Project Repository: [StreamVibe](https://github.com/maharhameed4-tech/streamvibe)

---

⭐ If you like this project, feel free to explore the repository and share your feedback!

**Built with ❤️ using React.js**
