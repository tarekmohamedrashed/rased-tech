import React from "react";
import { langContext } from "../../shared/Context/store";
import { TranslateAr } from "../../shared/languages/arabic";
import { TranslateEn } from "../../shared/languages/english";
import Crumb from "../../components/crumb/Crumb";
import HeaderSection from "../../components/Header-Section";
import careerImage from "../../assets/home/career-image.jpg";
import Interested from "../../components/interested-section";
import "./index.scss";

const Career = () => {
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  let { isEng } = React.useContext(langContext);

  return (
    <>
      <HeaderSection image={careerImage} />
      <section
        className="home-section career-page py-0"
        dir={isEng ? "ltr" : "rtl"}
      >
        <div className="container">
          <div className="row gx-0 gx-lg-4 d-flex justify-content-center align-items-center">
            <div className="col-lg-12 col-11">
              <Crumb
                backEn="Home"
                backAr="الرئيسيــة"
                currentEn="Career"
                currentAr="الوظائـف"
              />
            </div>
            <div className="col-lg-12 col-11">
              <div className="section-content">
                <h2>
                  {isEng ? TranslateEn.careerTitle : TranslateAr.careerTitle}
                </h2>
                <p>
                  <ul>
                    <li>
                      {isEng
                        ? TranslateEn.careerCaption1
                        : TranslateAr.careerCaption1}
                    </li>
                    <li>
                      {isEng
                        ? TranslateEn.careerCaption2
                        : TranslateAr.careerCaption2}
                    </li>
                    <li>
                      {isEng
                        ? TranslateEn.careerCaption3
                        : TranslateAr.careerCaption3}
                    </li>
                  </ul>
                  
                </p>
              </div>
            </div>
            <div className="col-lg-12 col-11">
              <div className="section-content mb-5">
                <h2>
                  {isEng ? TranslateEn.tableTitle : TranslateAr.tableTitle}
                </h2>
                <div className="cont-table">
                  <table className="table table-responsive table-hover">
                    <thead>
                      <tr>
                        <th scope="col">{isEng ? 'JOB TITLE' : 'المسمى الوظيفي'}</th>
                        <th scope="col">{isEng ? 'DEPARTMENT' : 'القسـم'}</th>
                        <th scope="col">{isEng ? 'Date' : 'التاريـخ'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Software Engineer</td>
                        <td>Development</td>
                        <td>March 13, 2024</td>
                      </tr>
                      <tr>
                        <td>Sales Executive</td>
                        <td>Operation</td>
                        <td>December 5, 2023</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Interested />
    </>
  );
};

export default Career;
