import React, {useState} from "react";
import styles from "./styles.module.scss";
import CloseMinus from "../../../assets/icons/closeMinus.jsx";
import ArrowDown from "../../../assets/icons/arrowDown.jsx";

const Accordion = ({items, locale, startIndex = null}) => {
    const [openId, setOpenId] = useState(null);
    const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

    const L = {
        uk: {linkText: "Кнопка з посиланням"},
        en: {linkText: "View resource"},
    }[locale];

    const showNumbers = typeof startIndex === "number";

    return (
        <div className={styles.accordion}>
            {items.map((item, idx) => {
                const number = showNumbers ? startIndex + idx + 1 : null;

                return (
                    <div
                        key={item.id}
                        className={`${styles.item} ${
                            openId === item.id ? styles.open : ""
                        }`}
                    >
                        <button
                            className={styles.header}
                            onClick={() => toggle(item.id)}
                        >
              <span className={styles.title}>
                  {showNumbers && <span className={styles.number}>{number}.</span>}
                  {item.title}
              </span>
                            {openId === item.id ? <CloseMinus/> : <ArrowDown/>}
                        </button>

                        {openId === item.id && (
                            <div className={styles.content}>
                                <p>{item.content}</p>
                                {item.moreLink && (
                                    <a href={item.moreLink} className={styles.more}>
                                        {L.linkText}
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};

export default Accordion;
