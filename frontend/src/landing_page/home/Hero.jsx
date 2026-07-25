import React from "react";

function Hero() {
  return (
    <div className="container p-5">
      <div className="row text-center">
        <img
          src="/images/images/homeHero.png"
          alt="Hero img"
          className="mb-5"
        />
        <h1 className="mt-2 fs-2 mb-3">Invest in everything</h1>
        <p className="fs-5">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs,
          bonds, and more.
        </p>

        <button
          className="p-2 btn btn-primary fs-5 mt-3"
          style={{ width: "17%", margin: "0 auto" }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Hero;
