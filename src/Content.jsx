import React from "react";
import myPhoto from "./assets/IMG_20231006_095846.jpg";

function Content() {
  return (
    <div className="bg-purple">
      <div className="d-flex">
        <div className="bg-purple text-white vh-100  ">
          <div style={{ paddingTop: 150, paddingLeft: 100 }}>
            <div>
              <h2>Hello, It's Me</h2>
              <h1>
                <b>Mukeshkumar Parasuraman</b>
              </h1>
              <h2>
                And I'm a <b className="text-success">Front-End Developer</b>
              </h2>
              <p className="w-50">
                Hi, I’m Mukeshkumar Parasuraman, a passionate Front-End
                Developer with a strong interest in creating clean, responsive,
                and user-friendly web applications. I turning ideas into
                interactive experiences using React, Bootstrap, and modern web
                technologies.
              </p>
              <div className=" d-flex gap-5">
                <a href="" className="h2 hover-glow">
                  <i class="bi bi-instagram"></i>
                </a>
                <a
                  href="mailto:mukeshtechie19@gmail.com"
                  title="Email Me"
                  className=" h2  hover-glow"
                >
                  <i className="bi bi-envelope"></i>
                </a>

                <a
                  href="https://www.linkedin.com/in/mukesh-kumar-p-216328311/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" h2 hover-glow"
                  title="LinkedIn"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
              </div>
              <div className="text-white">
                <a
                  href="./src/assets/MUKESHKUMAR P.pdf"
                  download
                  className="border p-2 text-decoration-none hover-zoom link-fade-underline rounded fw-semibold"
                >
                  Download CV
                </a>
              </div>
            </div>
          </div>
        </div>
        <div>
          <div className="d-flex bg-purple pe-5 me-5 pt-5 mt-5 ">
            <img
              src={myPhoto}
              alt="Mukeshkumar Parasuraman"
              className="img-fluid rounded-circle"
              style={{ width: "500px", height: "500px", objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Content;
