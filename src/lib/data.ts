
export type FoodItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Pizza' | 'Burgers' | 'Desserts' | 'Drinks' | 'Dishes';
  imageId: string;
};

export type Category = {
  id: string;
  name: 'Pizza' | 'Burgers' | 'Desserts' | 'Drinks' | 'Dishes';
  imageId: string;
};

export const categories: Category[] = [
  { id: 'cat-1', name: 'Pizza', imageId: 'pizza-cat' },
  { id: 'cat-2', name: 'Burgers', imageId: 'burger-cat' },
  { id: 'cat-3', name: 'Desserts', imageId: 'dessert-cat' },
  { id: 'cat-4', name: 'Drinks', imageId: 'drinks-cat' },
  { id: 'cat-5', name: 'Dishes', imageId: 'dishes-cat' },
];

export const foodItems: FoodItem[] = [
  {
    id: 'food-1',
    name: 'Supreme Pizza',
    description: 'The ultimate pizza with all your favorite toppings.',
    price: 15.99,
    category: 'Pizza',
    imageId: 'pizza-1',
  },
  {
    id: 'food-2',
    name: 'Classic Burger',
    description: 'A timeless classic with a juicy beef patty, cheese, and fresh vegetables.',
    price: 9.99,
    category: 'Burgers',
    imageId: 'burger-1',
  },
  {
    id: 'food-3',
    name: 'Molten Chocolate Lava Cake',
    description: 'Decadent chocolate cake with a gooey, molten center.',
    price: 6.99,
    category: 'Desserts',
    imageId: 'dessert-1',
  },
  {
    id: 'food-4',
    name: 'Artisanal Iced Tea',
    description: 'Freshly brewed and perfectly sweetened for a refreshing sip.',
    price: 3.49,
    category: 'Drinks',
    imageId: 'drink-1',
  },
  {
    id: 'food-5',
    name: 'Veggie Pizza',
    description: 'A garden-fresh pizza loaded with colorful vegetables.',
    price: 14.99,
    category: 'Pizza',
    imageId: 'pizza-cat',
  },
  {
    id: 'food-6',
    name: 'Double Bacon Cheeseburger',
    description: 'For the hungry! Two patties, double cheese, and crispy bacon.',
    price: 12.99,
    category: 'Burgers',
    imageId: 'burger-cat',
  },
  {
    id: 'food-7',
    name: 'Creamy Tomato Pasta',
    description: 'Delicious pasta in a rich and creamy tomato sauce.',
    price: 13.50,
    category: 'Dishes',
    imageId: 'pasta',
  },
  {
    id: 'food-8',
    name: 'Hearty Chicken Soup',
    description: 'A warm and comforting bowl of chicken and vegetable soup.',
    price: 7.99,
    category: 'Dishes',
    imageId: 'soup',
  },
  {
    id: 'food-9',
    name: 'Club Sandwich',
    description: 'Triple-decker sandwich with turkey, bacon, lettuce, and tomato.',
    price: 11.25,
    category: 'Dishes',
    imageId: 'sandwich',
  },
  {
    id: 'food-10',
    name: 'Gourmet Mac & Cheese',
    description: 'Creamy, cheesy, and baked to perfection.',
    price: 10.99,
    category: 'Dishes',
    imageId: 'macaroni',
  },
  {
    id: 'food-11',
    name: 'Crispy French Fries',
    description: 'Golden and crispy french fries, lightly salted.',
    price: 4.50,
    category: 'Dishes',
    imageId: 'fries',
  },
];
