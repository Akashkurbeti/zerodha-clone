import React from "react";
function Hero() {
  return (
    <div
      className="container-fluid p-5 pb-0  "
      style={{ backgroundColor: "#397DD0 ", color: "white" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          margin: "0 150px",
        }}
      >
        <h3 className="fs-5">Support Portal</h3>
        <a href="" style={{ color: "white" }}>
          Track Tickets
        </a>
      </div>
      <div className="row p-5 m-5">
        <div className="col px-5">
          <h2 className="fs-4 mb-5">
            Search for an answer or browse help topics to create a ticket
          </h2>
          <input className="form-control py-3" style={{ maxWidth:"500px"}}
            type="text"
            placeholder="Eg: how do i activate F&O, why is my order getting rejected .."
          />
          <br />
          <div className="my-component mt-4 ">
            <a href=""> Track account opening</a>

            <a href=""> Kite user manual</a>

            <a href=""> Track segment activation</a>

            <a href=""> Intraday.</a>

            <a href=""> margins</a>
          </div>
        </div>
        <div className="col  " style={{paddingLeft:"150px"}}>
          <h2 className="fs-4 fw-bold">Featured</h2>
          <div className="my-component"> <a href="">1. Current Takeovers and Delisting - January 2024</a><br /><br />
          <a href="">2. Latest Intraday leverages - MIS & CO</a></div>
         
        </div>
      </div>
    </div>
  );
}

export default Hero;
