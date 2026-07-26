import React from "react";
function Hero() {
  return (
    <div className="conatainer">
      <div className=" row text-center p-5 m-5 ">
        <h1 className="fs-2">Charges</h1>
        <p className="fs-5 text-muted">List of all charges and taxes</p>
      </div>
      <div className="mx-auto" style={{maxWidth:"1100px"}}>
      <div className="row text-center ">
        <div className="col-lg-4 ">
          <img className="img-fluid"style={{width:"70%"}}src="/images/images/pricing0.svg" alt="" />
          <h2 className="py-3"> Free equity delivery</h2>
          <p className="text-muted">All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage. </p>
        </div>
        <div  className="col-lg-4">
          <img className="img-fluid "style={{width:"70%"}}src="/images/images/pricingEquity.svg" alt="" />
          <h2 className="py-3"> Intraday and F&O trades</h2>
          <p className="text-muted">Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades. </p>
        </div>
        <div  className="col-lg-4">
          <img className="img-fluid" style={{width:"70%"}}src="/images/images/pricingMF.svg" alt="" />
          <h2 className="py-3"> Free direct MF</h2>
          <p className="text-muted">All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges. </p>
        </div>
      </div>
      </div>
    </div>
  );
}

export default Hero;
