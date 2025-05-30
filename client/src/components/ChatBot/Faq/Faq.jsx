import React from "react";
import styles from "./styles.module.scss";
import CButton from "../Button";
import Accordion from "../Accordion/Accordion";
import {useQuery} from "@tanstack/react-query";
import axios from "axios";
import {useOutletContext, useNavigate} from "react-router-dom";

async function fetchTopMenus(locale) {
    const {data} = await axios.get("/api/faq", {params: {locale}});
    return data;
}

const Faq = () => {
    const navigate = useNavigate();
    const {locale} = useOutletContext();
    const {data, isLoading} = useQuery({
        queryKey: ["faqMenus", locale],
        queryFn: () => fetchTopMenus(locale),
    });

    if (isLoading) return <div>Завантаження…</div>;

    const categories = data.buttons.filter(btn => !btn.url);
    const leaves = data.buttons.filter(btn => !!btn.url);

    return (
        <div className={styles.container}>
            {categories.map((btn, idx) => (
                <CButton
                    key={btn.id}
                    index={idx}
                    action={() => navigate(`/faq/${btn.id}?locale=${locale}`)}
                >
                    <span className={styles.btnId}>{idx + 1}.</span>
                    {btn.name}
                </CButton>
            ))}

            {leaves.length > 0 && (
                <Accordion
                    items={leaves.map(leaf => ({
                        id: leaf.id,
                        title: leaf.name,
                        content: leaf.description || "",
                        moreLink: leaf.url,
                    }))}
                    locale={locale}
                    startIndex={categories.length}
                />
            )}
        </div>
    );
}

export default Faq;
