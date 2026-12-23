import React from 'react'
import { Link } from 'react-router-dom'
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { langContext } from "../../shared/Context/store";

const Quotation = () => {

    let { isEng } = React.useContext(langContext);

  return (
    <div className="home-section quotation-section">
        <div className="container h-100">
          <div className="quotation-content">
            <h2>
              {isEng
                ? "Just dream and we will make your dream come true With the best quality and lowest price."
                : "فقط احلم وعلينا تحقيق حلمك بأفضل جودة وأقل سعر."}
            </h2>
            <p>
              {isEng
                ? "You have any questions or want to request one of our services, contact us."
                : "لديك أي استفسار أو تريد طلب احدى خدماتنـا قم بالتواصل معنا."}
            </p>
            <div className="section-content">
              <Link className="special-link" to="../contact">
                {isEng ? (
                  <>
                    {" "}
                    Contact Now <BsArrowRight className="ms-1" />{" "}
                  </>
                ) : (
                  <>
                    {" "}
                    تواصـل الآن <BsArrowLeft className="me-1" />
                  </>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>
  )
}

export default Quotation