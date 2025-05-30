import {useState, useEffect, useMemo} from "react";
import {useSearchParams} from "react-router-dom";
import axios from "axios";
import Accordion from "../../../components/ChatBot/Accordion/Accordion.jsx";
import SearchIcon from "../../../assets/icons/searchIcon.jsx";
import styles from "./styles.module.scss";

const Resources = () => {
    const [searchParams] = useSearchParams();
    const locale = searchParams.get("locale") || "uk";

    const [tags, setTags] = useState([]);
    const [selectedTag, setSelectedTag] = useState(null);
    const [works, setWorks] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        axios.get("/api/tags")
            .then(res => {
                setTags(res.data);
                if (res.data.length > 0) {
                    setSelectedTag(res.data[0].value);
                }
            })
            .catch(console.error);
    }, []);

    useEffect(() => {
        console.log("raw works from server:", works);
        if (selectedTag == null) return;
        axios
            .get("/api/works", {params: {tag: selectedTag}})
            .then(res => {
                setWorks(res.data.data);
            })
            .catch(console.error);
    }, [selectedTag]);

    const filteredWorks = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();

        return (works || [])
            .map(work => ({
                id: work.id,
                title: locale === "en" ? work.en_name : work.ua_name,
                content: locale === "en"
                    ? work.en_description
                    : work.ua_description,
                moreLink: work.url || null,
            }))
            .filter(item => item.title.toLowerCase().includes(term));
    }, [works, searchTerm, locale]);

    const L = {
        uk: {
            placeholder: "Пошук роботи",
            found: "Знайдено",
            one: "результат",
            many: "ів",
        },
        en: {
            placeholder: "Search work",
            found: "Found",
            one: "result",
            many: "s",
        }
    }[locale];

    return (
        <div className={styles.wrapper}>
            <div className={styles.header}>
                <select
                    className={styles.dropdown}
                    value={selectedTag ?? ""}
                    onChange={e => setSelectedTag(Number(e.target.value))}
                >
                    {tags.map(tag => (
                        <option key={tag.value} value={tag.value}>
                            {locale === "en" ? tag.en_label : tag.ua_label}
                        </option>
                    ))}
                </select>

                <div className={styles.searchWrapper}>
                    <SearchIcon className={styles.searchIcon}/>
                    <input
                        type="text"
                        className={styles.search}
                        placeholder={L.placeholder}
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className={styles.count}>
                {L.found} {filteredWorks.length}{" "}
                {filteredWorks.length % 10 === 1 && filteredWorks.length !== 11
                    ? L.one
                    : L.one + L.many}
            </div>

            <Accordion items={filteredWorks} locale={locale}/>
        </div>
    );
};

export default Resources;
