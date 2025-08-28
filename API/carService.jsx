const cars = [
  {
    id: 1,
    name: "Toyota Camry",
    price: 30000,
    image: "https://i.imgur.com/1n7fT1W.jpg",
    description: "Sedan hạng D sang trọng, bền bỉ.",
  },
  {
    id: 2,
    name: "Honda Civic",
    price: 25000,
    image: "https://i.imgur.com/8xg6D1b.jpg",
    description: "Sedan thể thao, tiết kiệm nhiên liệu.",
  },
  {
    id: 3,
    name: "Vinfast VF8",
    price: 40000,
    image: "https://i.imgur.com/kd9kW1Z.jpg",
    description: "Xe điện Việt Nam hiện đại.",
  },
];

export const getCars = async () => {
  return cars;
};

export const getCarById = async (id) => {
  return cars.find((c) => c.id == id);
};
