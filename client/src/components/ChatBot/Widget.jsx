import {Box, IconButton} from "@mui/material";
import WidgetIcon from "../../assets/icons/widgetIcon.jsx";
import {useState} from "react";
import WidgetHeader from "./WidgetHeader/index.jsx";
import {Outlet, useNavigate} from "react-router-dom";

const Widget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [locale, setLocale] = useState("uk");

    const navigate = useNavigate();

    const toggleModal = () => {
        const opening = !isOpen;
        setIsOpen(opening);
        if (opening) {
            navigate(`/faq?locale=${locale}`);
        }
    };

    const toggleLanguage = () => {
        setLocale((prev) => (prev === "uk" ? "en" : "uk"));
        if (isOpen) {
            navigate(`/faq?locale=${locale === "uk" ? "en" : "uk"}`);
        }
    };

    return (
        <Box position="absolute" bottom={50} right={50} sx={{ zIndex: 9999 }}>
            {isOpen ? (
                <Box
                    sx={{
                        borderRadius: 6,
                        width: 560,
                        height: 540,
                        overflow: "hidden",
                        bgcolor: "#D7E3D7",
                        display: "flex",
                        flexDirection: "column",
                        zIndex: 9999
                    }}
                >
                    <WidgetHeader
                        toggleModal={toggleModal}
                        locale={locale}
                        toggleLanguage={toggleLanguage}
                    />
                    <Box
                        sx={{
                            flex: 1,
                            overflowY: "auto",
                            padding: "1rem",
                            scrollbarWidth: "none",
                            "&::-webkit-scrollbar": {display: "none"},
                        }}
                    >
                        <Outlet context={{locale}}/>
                    </Box>
                </Box>
            ) : (
                <IconButton onClick={toggleModal}>
                    <WidgetIcon/>
                </IconButton>
            )}
        </Box>
    );
};

export default Widget;
