import { Service } from "../../types";
import { services } from "./data.ts";
import styles from "./ServiceList.module.scss";

interface ServiceListProps {
  onAddService: (service: Service) => void;
}

const ServiceList = ({ onAddService }: ServiceListProps) => {
  return (
    <section className={styles.list}>
      {services.map((service) => (
        <div key={service.id} className={styles.card}>
          <h3 className={styles.name}>{service.name}</h3>
          <div className={styles.price}>
            {service.price.toLocaleString("ru-RU")} ₽
          </div>
          <button
            type="button"
            className={styles.button}
            onClick={() => onAddService(service)}
          >
            Добавить
          </button>
        </div>
      ))}
    </section>
  );
};

export default ServiceList;
