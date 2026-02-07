import React from 'react'
import { useEffect, useState } from 'react'
import "./player.css"
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
  const { id } = useParams();

  const navigate = useNavigate();

  const [apiDta, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""

  });

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMGYyMTkxMmJiOWVkMzljODMzYjE4MzcxZTUzNmEyNyIsIm5iZiI6MTc2ODYyMjkzMi4zMzEsInN1YiI6IjY5NmIwYjU0ZDczZDgxZGVjZWFhOWVhZCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.SAmqMbGUYbMn3vcH8qM7_Km3Do8d0wpBUWXZscykZKk'
    }
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results[0]))
      .catch(err => console.error(err));
  }, []);


  return (
    <div className="player">
      <img
        src={back_arrow_icon}
        alt="back"
        onClick={() => navigate(-1)}
      />
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiDta.key}`}
        title="trailer"
        frameBorder="0"
        allowFullScreen
      ></iframe>
      <div className='player-info'>
        <p>{apiDta.published_at.slice(0, 10)}</p>
        <p>{apiDta.name}</p>
        <p>{apiDta.type}</p>

      </div>
    </div>
  )
}

export default Player
