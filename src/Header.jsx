import React from "react";

function Header() {
  return (
    <div className="bg-purple text-white col-md-6 col-12 ">
      <div>
        <div className="d-flex pt-3 fw-bold">
          <div className="ps-5 ms-5">
            <h1 className="">PortFolio</h1>
          </div>
          <div className="d-flex gap-5  ms-auto justify-content-center align-items-center ">
            <ul className="text-white list-unstyled d-flex gap-5 ">
              <li>
                <a href="#" className=" h2 hover-zoom link-fade-underline text-decoration-none">
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className=" h2 hover-zoom link-fade-underline text-decoration-none"
                >
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="h2 hover-zoom link-fade-underline  text-decoration-none">
                  Skills
                </a>
              </li>
              <li>
                
                <a href="#" className="h2  me-5 hover-zoom link-fade-underline text-decoration-none">
                  Projects
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Header;
