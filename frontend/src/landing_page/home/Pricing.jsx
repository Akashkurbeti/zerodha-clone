import React from "react";

function Pricing() {
  return (
    <div className="container p-5">
      <div className="row ">
        <div className="col-4 ">
          <h2 className="fs-4 pb-4">Unbeatable pricing</h2>
          <p>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a
            href=""
            className="text-center "
            style={{ textDecoration: "none" }}
          >
            See pricing <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col-2"></div>
        <div className="col-6">
          <div className="row text-center">
            <div className="col border p-4">
              <h1>₹0</h1>

              <p>Free equity delivery and direct mutual funds</p>
            </div>
            <div className="col p-4 border">
              <h1>₹20</h1>
              <p> Intraday and F&O</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
