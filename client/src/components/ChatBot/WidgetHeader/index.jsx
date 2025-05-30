import styles from "./styles.module.scss";
import logo from "../../../assets/logo.png";
import {IconButton} from "@mui/material";
import CloseIcon from "../../../assets/icons/closeIcon.jsx";
import {useNavigate, useLocation} from "react-router-dom";
import {useEffect, useState} from "react";
import FlagUkraine from "../../../assets/icons/flagUkraine.jsx";
import FlagUk from "../../../assets/icons/flagUk.jsx";

const tabLabels = {
    uk: ["Часті питання", "Академ. ресурси"],
    en: ["FAQ", "Academic resources"]
};

const WidgetHeader = ({toggleModal, locale, toggleLanguage}) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [activeButton, setActiveButton] = useState(1);

    useEffect(() => {
        if (location.pathname.startsWith("/resources")) {
            setActiveButton(2);
        } else {
            setActiveButton(1);
        }
    }, [location.pathname]);

    const handleTabChange = (tab) => {
        setActiveButton(tab);
        const base = tab === 1 ? "/faq" : "/resources";
        navigate(`${base}?locale=${locale}`);
    };

    return (
        <div className={styles.container}>
            <div className={styles.container__image}>
                <img src={logo} alt="logo"/>
            </div>
            <div className={styles.container__btnGroup}>
                {tabLabels[locale].map((label, i) => {
                    const tabIndex = i + 1;
                    return (
                        <button
                            key={tabIndex}
                            onClick={() => handleTabChange(tabIndex)}
                            className={`${styles.container__btn} ${
                                activeButton === tabIndex ? styles.active : ""
                            }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>
            <IconButton onClick={toggleLanguage} sx={{
                mr: 1.5,
                border: '1px solid #fff',
                borderRadius: '8px',
                overflow: 'hidden',
                marginRight: '1.5rem',
                '& .MuiTouchRipple-root': {
                    borderRadius: '8px',
                },
                '&:hover': {
                    backgroundColor: 'rgba(255, 0, 0, 0.12)',

                },
                '&:active': {
                    backgroundColor: 'rgba(255, 0, 0, 0.12)',
                    borderColor: 'rgba(255, 213, 0, 1)',
                }
            }}>
                {locale === "uk"
                    ? <FlagUkraine/>
                    : <FlagUk/>
                }
            </IconButton>

            <IconButton onClick={toggleModal} sx={{mr: 1.5}} className={styles.btnClose}>
                <CloseIcon/>
            </IconButton>
        </div>
    );
};

export default WidgetHeader;
