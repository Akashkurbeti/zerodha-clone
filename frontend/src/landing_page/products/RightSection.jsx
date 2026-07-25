import React from "react";
function RightSection({
  imageURL,
  productName,
  productDesription,
 link1,
  learnMore,
}) {
  return (
    <div className="container   px-5">
      <div className="mx-auto" style={{ maxWidth: "1050px" }}>
        <div className="row  align-items-center py-5 gx-5">
          <div className="col-lg-5 col-lg-5 ps-lg-5">
            <div style={{ maxWidth: "380px", paddingLeft: "65px" }}>
              <h1 className="fs-4 pb-2">{productName}</h1>
              <p style={{ lineHeight: "1.9em" }}>{productDesription}</p>
              <div>
                
                <a href={learnMore} className="text-decoration-none me-5">
                  {link1} <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
              <br />
            </div>
          </div>
          <div className="col-lg-7">
            <img src={imageURL} className="img-fluid" alt={productName} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
