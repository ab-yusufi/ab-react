import React from "react";

const ShowNewz = ({ detail }) => {
  return (
    <>
      <h1>{detail.url}</h1>
      <img src={detail?.urlToImage} className="w-50" />
      <p>{detail.content}</p>
    </>
  );
};

export default ShowNewz;
