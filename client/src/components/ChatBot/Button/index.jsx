import styles from "./styles.module.scss";
import ArrowRight from "../../../assets/icons/arrowRight.jsx";

const CButton = ({children, action, id}) => {
    return (
        <button className={styles.btn} onClick={() => action(id)}>

            <div className={styles.btn__container}>
                {children}
            </div>

            <ArrowRight/>
        </button>
    );
};

export default CButton;
