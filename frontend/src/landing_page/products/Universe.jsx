import React from "react";
function Universe() {
  return (
    <div className="container mb-5 pb-5">
     
      <div className=" text-center m-5 ">
        <h2 className="fs-4 p-3">The Zerodha Universe</h2>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>
      <div className="mx-auto" style={{maxWidth:"980px"}}>
      <div className="row gx-1">
        <div className="col-lg-4 text-center">
          <img src="/images/images/zerodhaFundhouse.png" alt="" 
          className="img-fluid mt-5" 
          style={{width:"65%"}}/>
          <p className="mx-auto text-muted mt-3" style={{ maxWidth: "250px" ,fontSize:"12px"}}>
            Our asset management venture that is creating simple and transparent
            index funds to help you save for your goals.
          </p>
           <img src="/images/images/streakLogo.png" alt=""
           className="img-fluid mt-5"
           style={{width:"50%"}} />
          <p className="mx-auto mt-3" style={{ maxWidth: "200px",fontSize:"12px" }}>
            Systematic trading platform that allows you to create and backtest
            strategies without coding.
          </p>

          
        </div>
        <div className="col-lg-4 text-center">
            <img src="/images/images/sensibullLogo.svg" alt=""
           className="img-fluid mt-5"
           style={{width:"70%"}} />
          <p className="mx-auto mt-3" style={{ maxWidth: "280px" ,fontSize:"12px"}}>
            Options trading platform that lets you create strategies, analyze
            positions, and examine data points like open interest, FII/DII, and
            more.
          </p>
          <img src="/images/images/smallcaseLogo.png" alt="" 
           className="img-fluid mt-5"
           style={{width:"70%"}}/>
          <p className="mx-auto mt-3" style={{ maxWidth: "200px",fontSize:"12px" }}>
            Thematic investing platform that helps you invest in diversified
            baskets of stocks on ETFs.
          </p>
          

         
        </div>
        <div className="col-lg-4 text-center">
            <img src="/images/images/tijori.svg" alt=""
           className="img-fluid mt-5" 
           style={{width:"45%"}}/>
          <p className="mx-auto mt-3" style={{ maxWidth: "250px",fontSize:"12px" }}>
            Investment research platform that offers detailed insights on
            stocks, sectors, supply chains, and more.
          </p>
          

          <img src="/images/images/dittoLogo.png" alt="" 
           className="img-fluid mt-5"
           style={{width:"45%"}}/>
          <p className="mx-auto mt-3" style={{ maxWidth: "200px" ,fontSize:"12px"}}>
            Personalized advice on life and health insurance. No spam and no
            mis-selling.
          </p>
        </div>
        <button
          className=" btn btn-primary fs-5 mt-5"
          style={{ borderRadius:"2px",width: "21%", margin: "0 auto" }}
        >
          Sign up for free
        </button>
      </div>
      
      </div>
       </div>
   
  );
}

export default Universe;
