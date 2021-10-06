import { useState, useEffect } from "react";
import "./Newzzy.css";
import Navbar from "./layouts/Navbar/Navbar";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Axios from "axios";
import NewsCard from "./components/NewsCard/NewsCard";

function Newzzy() {
  const [isLoading, setIsLoading] = useState(true);
  const [totalResults, setTotalResults] = useState();
  const [details, setDetails] = useState([]);
  const [category, setCategory] = useState("general");
  const [query, setQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [index, setIndex] = useState(0);

  const URL = `https://newsapi.org/v2/top-headlines?country=in&pageSize=30&category=${category}&apiKey=${process.env.REACT_APP_NEWZZY_KEY}`;
  const querySearch = `https://newsapi.org/v2/everything?q="${query}"&language=en&apiKey=${process.env.REACT_APP_NEWZZY_KEY}`;

  useEffect(() => {
    getNews();
  }, [category]);

  const getNews = async () => {
    try {
      setIsLoading(true);
      const { data } = await Axios.get(URL);
      const totalResults = data.totalResults;
      setTotalResults(totalResults);
      const details = data.articles;
      setDetails(details);
      setIsLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Router>
      <Navbar category={category} setCategory={setCategory} />
      {isLoading ? (
        <div className="vh-100 d-flex justify-content-center align-items-center ">
          <div
            class="spinner-grow text-primary"
            style={{ width: "6rem", height: "6rem" }}
            role="status"
          ></div>
        </div>
      ) : (
        <div className="container">
          {details.map((detail, i) => (
            <NewsCard
              key={i}
              detail={detail}
              onClick={() => {
                setIndex(i);
                console.log(index);
              }}
            />
          ))}
        </div>
      )}
    </Router>
  );
}

export default Newzzy;
