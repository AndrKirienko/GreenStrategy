import {useParams, useNavigate, useOutletContext} from "react-router-dom";
import Accordion from "../../../components/ChatBot/Accordion/Accordion.jsx";
import CButton from "../../../components/ChatBot/Button/index.jsx";
import styles from "./styles.module.scss";
import ArrowLeft from "../../../assets/icons/arrowLeft.jsx";
import {useQuery} from "@tanstack/react-query";
import axios from "axios";

async function fetchChildMenus({parentId, locale}) {
    const url = parentId ? `/api/faq/${parentId}` : "/api/faq";
    const res = await axios.get(url, {params: {locale}});
    return res.data;
}

const FaqDesc = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const {locale} = useOutletContext();
    const parentId = id || null;

    const {data, isLoading} = useQuery({
        queryKey: ["faqSubmenus", parentId, locale],
        queryFn: () => fetchChildMenus({parentId, locale}),
        enabled: locale != null,
    });

    if (isLoading) return <div>Завантаження…</div>;

    const categories = data.buttons.filter(btn => btn.url == null);
    const leaves = data.buttons.filter(btn => btn.url != null);

    return (
        <div className={styles.wrapper}>
            <button
                className={styles.back}
                onClick={() => {
                    if (data.parent_id) {
                        navigate(`/faq/${data.parent_id}?locale=${locale}`);
                    } else {
                        navigate(`/faq?locale=${locale}`);
                    }
                }}
            >
                <ArrowLeft/> Повернутись до категорій
            </button>

            <div className={styles.container}>
                {categories.map((cat, idx) => (
                    <CButton
                        key={cat.id}
                        index={idx}
                        action={() =>
                            navigate(`/faq/${cat.id}?locale=${locale}`)
                        }
                    >
                        {cat.name}
                    </CButton>
                ))}

                {leaves.length > 0 && (
                    <Accordion
                        items={leaves.map((leaf) => ({
                            id: leaf.id,
                            title: leaf.name,
                            content: leaf.description || "",
                            moreLink: leaf.url,
                        }))}
                        locale={locale}
                    />
                )}
            </div>
        </div>
    );
};

export default FaqDesc;
