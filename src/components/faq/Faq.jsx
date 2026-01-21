import React, { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa6";
import "./Faq.css";

const FAQS = [
  {
    question: "What does telemedicine mean?",
    answer:
      "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.",
  },
  {
    question: "What does telemedicine used for?",
    answer: "",
  },
  {
    question: "What equipment do you require for telemedicine?",
    answer: "",
  },
  {
    question: "What are the pros or advantages of telemedicine?",
    answer: "",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="faq">
      <div className="faq__left">
        <span className="faq__badge">FAQ</span>
        <h2 className="faq__title">Frequently Asked Questions</h2>

        <div className="faq__list">
          {FAQS.map((item, index) => (
            <div className="faq__item" key={index}>
              <div
                className="faq__question"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
              >
                <h4>{item.question}</h4>
                <span className="faq__icon">
                  {openIndex === index ? <FaMinus /> : <FaPlus />}
                </span>
              </div>

              {openIndex === index && item.answer && (
                <p className="faq__answer">{item.answer}</p>
              )}

              <div className="faq__line"></div>
            </div>
          ))}
        </div>
      </div>

      <div className="faq__right">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7bQEMc73omFwvxPDXta8V17FoUGAGHSXdSQ&s"
          alt="FAQ"
        />
      </div>
    </section>
  );
};

export default Faq;
