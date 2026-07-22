import React from "react";

function Education() {
  return (
    <div className="container mt-5 p-5">
      <div className="row">
        <div className="col">
          <img src="/images/images/education.svg" alt="education" />
        </div>
        <div className="col">
          <h1>Free and open market education</h1>
          <p className="my-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>
          <a
            href=""
            className="text-center "
            style={{ textDecoration: "none" }}
          >
            Varsity <i class="fa-solid fa-arrow-right"></i>
          </a>
          <p className="mt-5 mb-4">
            TradingQ&A, the most active trading and investment community in
            India for all your market related queries.
          </p>
          <a
            href=""
            className="text-center "
            style={{ textDecoration: "none" }}
          >
            TradingQ&A <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Education;
