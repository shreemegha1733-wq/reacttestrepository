import React, { useEffect, useState } from "react";
import axios from "axios";

const Home = () => {
  const [randomContent, setRandomContent] = useState({
    title: "Initial Title",
    plot: "Quickly design and customize responsive mobile-first sites withBootstrap, the world’s most popular front-end open source toolkit,featuring Sass variables and mixins, responsive grid system,extensive prebuilt components, and powerful JavaScript plugins.",
    poster:
      "https://m.media-amazon.com/images/M/MV5BZmY2NjUzNDQtNTgxNC00M2Q4LTljOWQtMjNjNDBjNWUxNmJlXkEyXkFqcGdeQXVyNTA4NzY1MzY@._V1_SX300.jpg",
  });
  const fetchRandomContent = async () => {
    const result = await axios.get("https://fooapi.com/api/movies/rand");
    setRandomContent({
      title: result.data.data.title,
      plot: result.data.data.plot,
      poster: result.data.data.poster,
    });
  };
  useEffect(() => {
    fetchRandomContent();
  }, []);
  return (
    <>
      <div className="px-4 py-5 my-5 text-center">
        {" "}
        <img
          className="d-block mx-auto mb-4"
          src={randomContent.poster}
          alt=""
        // width="72"
        // height="57"
        />{" "}
        <h1 className="display-5 fw-bold text-body-emphasis">
          {randomContent.title}
        </h1>{" "}
        <div className="col-lg-6 mx-auto">
          {" "}
          <p className="lead mb-4">{randomContent.plot}</p>{" "}
          <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
            {" "}
            <button
              onClick={fetchRandomContent}
              type="button"
              className="btn btn-primary btn-lg px-4 gap-3"
            >
              Random Content
            </button>
          </div>{" "}
        </div>{" "}
      </div>
    </>
  );
};

export default Home;
