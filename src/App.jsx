import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import ListItem from "./component/ListItem";



function App() {
  const movies = [
    {
      title: "Assassin's Creed",
      year: 2006,
      runtime: 30,
      genres: ["Crime", "Action"],
      imdbRating: 6.7,
      imdbVotes: null,
      poster: "https://...",
    },
    {
      title: "Luke Cage",
      year: 2016,
      runtime: 55,
      genres: ["Crime", "Action"],
      imdbRating: null,
      imdbVotes: null,
      poster: "https://...",
    },
    {
      title: "Doctor Strange",
      year: 2016,
      runtime: null,
      genres: ["Fantasy", "Action"],
      imdbRating: null,
      imdbVotes: null,
      poster: "https://...",
    },
  ];
  return (
    <ul>
      <ListItem movies={movies}/>
    </ul>
  );
}


export default App;
