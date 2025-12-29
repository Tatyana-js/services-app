import { SelectedService } from "../../types";
import styles from "./OrderSummary.module.scss";

interface OrderSummaryProps {
  selectedServices: SelectedService[];
  onRemoveService: (id: number) => void;
  onPlaceOrder: () => void;
  onAddService: (service: SelectedService) => void;
}

const OrderSummary = ({
  selectedServices,
  onPlaceOrder,
  onAddService,
  onRemoveService,
}: OrderSummaryProps) => {
  const totalAmount = selectedServices.reduce(
    (sum, service) => sum + service.price * service.quantity,
    0,
  );

  return (
    <aside className={styles.container}>
      <h2 className={styles.title}>Итого:</h2>
      {selectedServices.map((service) => (
        <div key={service.id} className={styles.item}>
          <span className={styles.name}>{service.name}</span>
          <div className={styles.quantity}>
            <button
              type="button"
              className={styles.quantity_button}
              onClick={() => onRemoveService(service.id)}
            >
              {"-"}
            </button>
            <span className={styles.quantity_number}>{service.quantity}</span>
            <button
              type="button"
              className={styles.quantity_button}
              onClick={() => onAddService(service)}
            >
              {"+"}
            </button>
          </div>
        </div>
      ))}
      <div className={styles.total_sum}>
        <span className={styles.total_sum_label}>Общая сумма:</span>
        <span className={styles.total_sum_amount}>
          {totalAmount.toLocaleString("ru-RU")} ₽
        </span>
      </div>
      <button
        type="button"
        className={styles.button}
        disabled={selectedServices.length === 0}
        onClick={onPlaceOrder}
      >
        Оформить заказ
      </button>
    </aside>
  );
};

export default OrderSummary;
