import React from "react";

function NavBar() {
  return (
    <div>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container">
          <a class="navbar-brand" href="#">
            <img src="/images/images/logo.svg" alt="logo" style={{width:"20%"}}/>
          </a>
          
            <form class="d-flex" role="search"> 
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            
            <ul class="navbar-nav mb-lg-0">
                <li class="nav-item">
                <a class="nav-link " aria-current="page" href="#">
                  SignUp
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link " aria-current="page" href="#">
                  About
                </a>
              </li>
                
              <li class="nav-item">
                <a class="nav-link " aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link " aria-current="page" href="#">
                  Product
                </a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link " aria-current="page">
                  Pricing
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link " aria-current="page">
                  Support
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link " aria-current="page">
                <i class="fa-solid fa-bars"></i>
                </a>
              </li>
            </ul>
            
          </div>
          </form>
        </div>
        
      </nav>
    </div>
  );
}

export default NavBar;
