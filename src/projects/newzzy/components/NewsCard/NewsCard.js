import React from "react";

const NewsCard = ({ detail }) => {
  return (
    <div className="card w-75 text-center mx-auto my-5">
      <img className="card-img-top" src={detail?.urlToImage} alt="" />
      <div className="card-body">
        <h5 className="card-title">{detail.title}</h5>
        <p className="card-text">{detail.description}</p>
        <a
          href={detail.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary"
        >
          Open Website
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
