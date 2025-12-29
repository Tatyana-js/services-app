export interface Service {
  id: number;
  name: string;
  price: number;
}

export interface SelectedService extends Service {
  quantity: number;
}

