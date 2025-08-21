import React from 'react'
import axios from "axios";
import { useEffect, useState } from "react";


const Movies = () => {
  const [movieData, setMovieData] = useState({
    id: "1",
    title: "The Shawshank Redemption",
    poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGdeQXVyNjAwNDUxODI@._V1_SX300.jpg",
  });
  const fetchmovieData = async () => {
    const result = await axios.get("https://fooapi.com/api/movies");
    console.log(result.data.data);
    // setMovieData(result.data.data);
  };

  useEffect(() => {
    fetchmovieData();
  }, []);
  return (
    <>
      <div className="album py-5 bg-body-tertiary">
        <div className="container">
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
            {/* {
              movieData.map((movie, index) => {
                return (
                  <div class="col" key={index}>
                    <div class="card shadow-sm">
                      <img src="" alt="" />
                      <div class="card-body">
                        <p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>
                        <div class="d-flex justify-content-between align-items-center">
                          <div class="btn-group">
                            <button type="button" class="btn btn-sm btn-outline-secondary">View</button>
                            <button type="button" class="btn btn-sm btn-outline-secondary">Edit</button>
                          </div> <small class="text-body-secondary">9 mins</small> </div>
                      </div>
                    </div>
                  </div>
                )
              })
            } */}
            <h1>HEllo</h1>

          </div>
        </div>
      </div>
    </>
  )
}

export default Movies
