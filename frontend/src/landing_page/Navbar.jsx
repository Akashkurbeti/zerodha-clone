import React from "react";
import { Link } from "react-router-dom";

function NavBar() {
  return (
    <div>
      <nav class="navbar navbar-expand-lg bg-body-tertiary">
        <div class="container">
          <Link class="navbar-brand" to="/">
            <img src="/images/images/logo.svg" alt="logo" style={{width:"20%"}}/>
          </Link>
          
            <form class="d-flex" role="search"> 
          <div class="collapse navbar-collapse" id="navbarSupportedContent">
            
            <ul class="navbar-nav mb-lg-0">
                <li class="nav-item">
                <Link class="nav-link " aria-current="page" to="/signup">
                  SignUp
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link " aria-current="page" to="/about">
                  About
                </Link>
              </li>
                
              <li class="nav-item">
                <Link class="nav-link " aria-current="page" to="/">
                  Home
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link " aria-current="page" to="/product">
                  Product
                </Link>
              </li>
              <li class="nav-item dropdown">
                <Link class="nav-link " aria-current="page" to="/pricing">
                  Pricing
                </Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link " aria-current="page" to="/support">
                  Support
                </Link>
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
