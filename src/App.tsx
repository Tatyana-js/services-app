import { useState } from "react";
import { Service, SelectedService } from "./types";
import ServiceList from "./components/ServiceList";
import OrderSummary from "./components/OrderSummary";
import "./styles/global.scss";
import "./styles/mixins.scss";
import "./styles/variables.scss";
import "./App.scss";

function App() {
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>(
    [],
  );
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const handleAddService = (service: Service) => {
    setSelectedServices((prev) => {
      const existingService = prev.find((s) => s.id === service.id);
      if (existingService) {
        return prev.map((s) =>
          s.id === service.id ? { ...s, quantity: s.quantity + 1 } : s,
        );
      }
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const handleRemoveService = (id: number) => {
    setSelectedServices((prev) => {
      const service = prev.find((s) => s.id === id);

      if (service && service.quantity > 1) {
        return prev.map((s) =>
          s.id === id ? { ...s, quantity: s.quantity - 1 } : s,
        );
      } else {
        return prev.filter((s) => s.id !== id);
      }
    });
  };

  const handlePlaceOrder = () => {
    setIsOrderPlaced(true);
    setSelectedServices([]);
  };

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Выбор услуг</h1>
      </header>
      <main className="main_container">
        {isOrderPlaced ? (
          <div className="order_placed">Заказ оформлен!</div>
        ) : (
          <>
            <ServiceList onAddService={handleAddService} />
            <OrderSummary
              selectedServices={selectedServices}
              onRemoveService={handleRemoveService}
              onPlaceOrder={handlePlaceOrder}
              onAddService={handleAddService}
            />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
