import { Injectable } from '@angular/core';
import { Strings } from 'src/app/enum/strings.enum';
import { Banner } from 'src/app/interfaces/banner.interface';
import { Category } from 'src/app/interfaces/category.interface';
//import { Chat } from 'src/app/interfaces/chat.interface';
import { Coupon } from 'src/app/interfaces/coupon.interface';
import { Item } from 'src/app/interfaces/item.interface';
import { Restaurant } from 'src/app/interfaces/restaurant.interface';
import { Address } from 'src/app/models/address.model';
import { Order } from 'src/app/models/order.model';
import { User } from 'src/app/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  radius = 20;// in km
  deliveryCharge = 20; 
  currency = Strings.CURRENCY;
  
  // Function that returns a Promise with a delayed response
  delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // Function using async/await to delay the response
  async delayedResponse(delayTime: number) {
    await this.delay(delayTime);
    return 'Response after ' + delayTime + ' milliseconds';
  }

  getRadius() {
    return this.radius;
  }

  getDeliveryCharge() {
    // calculate using your certain parameters
    return this.deliveryCharge;
  }

  users: User[] = [
    new User('nykz786@gmail.com', '9101000000', 'Nikhil Agarwal', '1', 'user', 'active'),
    new User('technyks@gmail.com', '9101000001', 'Technyks', '2', 'user', 'active'),
    new User('codingtechnyks@gmail.com', '9101000002', 'Coding Technyks', '3', 'user', 'active'),
    // new User('abc@gmail.com', '9101000003', 'Ravi S', '4', 'rider', 'active', null, 'DL05DL4321', 28.633255, 77.219487, 'active'),
    // new User('xyz@gmail.com', '9101000004', 'Xavier', '5', 'rider', 'active', null, 'DL05DL3322', 28.633255, 77.219487, 'active'),
  ];

  banners: Banner[] = [];

  // banners: Banner[] = [
  //   { id: '1', banner: 'assets/banners/1.jpg', active: true, restaurant_id: '1' },
  //   { id: '2', banner: 'assets/banners/2.jpg', active: true },
  //   { id: '3', banner: 'assets/banners/3.jpg', active: true },
  // ];

  allRestaurants: Restaurant[] = [];

  // allRestaurants: Restaurant[] = [
  //   {
  //     id: '1',
  //     cover: 'assets/restaurants/1.jpg',
  //     name: 'Stayfit Kitchen',
  //     cuisines: ['Indian', 'Italian', 'Mexican'],
  //     rating: 5,
  //     delivery_time: 25,
  //     distance: 2.5,
  //     price: 100,
  //     latitude: 28.633255,
  //     longitude: 77.219487,
  //     address: 'M-Block, Connaught Place, New Delhi, India',
  //   },
  //   {
  //     id: '2',
  //     cover: 'assets/restaurants/2.jpg',
  //     name: 'Healthy Bites',
  //     cuisines: ['Italian', 'Mexican', 'Chinese'],
  //     rating: 5,
  //     delivery_time: 25,
  //     distance: 2.5,
  //     price: 100,
  //     latitude: 12.975032,
  //     longitude: 77.601442,
  //     address: 'MG Road, Bangalore, India',
  //   },
  //   {
  //     id: '3',
  //     cover: 'assets/restaurants/3.jpg',
  //     name: 'Kolkata Roll Corner',
  //     cuisines: ['Bengali', 'Continental'],
  //     rating: 5,
  //     delivery_time: 25,
  //     distance: 2.5,
  //     price: 100,
  //     latitude: 22.556437,
  //     longitude: 88.353179,
  //     address: 'Elliot Road, Kolkata, India'
  //   },
  //   {
  //     id: '6',
  //     cover: 'assets/restaurants/3.jpg',
  //     name: 'Kolkata Roll',
  //     cuisines: ['Bengali', 'Continental'],
  //     rating: 5,
  //     delivery_time: 25,
  //     distance: 2.5,
  //     price: 100,
  //     latitude: 28.6541846,
  //     longitude: 77.2222642,
  //     address: 'Kashmiri Gate, Near, Lothian Rd, Inter State Bus Terminal, Mori Gate, New Delhi, Delhi, 110006, India'
  //   },
  //   {
  //     id: '4',
  //     cover: 'assets/restaurants/spiceofindia.png',
  //     name: 'Spice of India',
  //     cuisines: ['Indian', 'Chinese'],
  //     rating: 4.8,
  //     delivery_time: 30,
  //     distance: 3.2,
  //     price: 120,
  //     latitude: 28.652982,
  //     longitude: 77.193031,
  //     address: 'Pusa Road, New Delhi, India',
  //   },
  //   {
  //     id: '5',
  //     cover: 'assets/restaurants/pizza.jpg',
  //     name: 'Pizza Hub',
  //     cuisines: ['Italian', 'Indian', 'Spanish'],
  //     rating: 4.6,
  //     delivery_time: 20,
  //     distance: 1.8,
  //     price: 150,
  //     latitude: 28.653237,
  //     longitude: 77.237436,
  //     address: 'Lal Qila, Chandni Chowk, Delhi, 110006',
  //   },
  // ];
  
  allCategories: Category[] = [];

  // allCategories: Category[] = [
  //   { id: '1', name: 'North Indian', restaurant_id: '1' },
  //   { id: '2', name: 'Italian', restaurant_id: '1' },
  //   { id: '3', name: 'Chinese', restaurant_id: '1' },
  //   { id: '4', name: 'South Indian', restaurant_id: '1' },
  //   { id: '5', name: 'Mexican', restaurant_id: '2' },
  //   { id: '6', name: 'Chinese', restaurant_id: '2' },
  //   { id: '7', name: 'Desserts', restaurant_id: '2' },
  //   { id: '8', name: 'Continental', restaurant_id: '3' },
  //   { id: '9', name: 'Bengali', restaurant_id: '3' },
  //   { id: '10', name: 'Rolls', restaurant_id: '3' },
  //   { id: '11', name: 'Japanese', restaurant_id: '3' },
  //   { id: '12', name: 'Indian', restaurant_id: '4' },
  //   { id: '13', name: 'Chinese', restaurant_id: '4' },
  //   { id: '14', name: 'Spanish', restaurant_id: '5' },
  //   { id: '15', name: 'Italian', restaurant_id: '5' },
  //   { id: '16', name: 'Indian', restaurant_id: '5' },
  //   { id: '17', name: 'Continental', restaurant_id: '6' },
  //   { id: '18', name: 'Bengali', restaurant_id: '6' },
  //   { id: '19', name: 'Rolls', restaurant_id: '6' },
  //   { id: '20', name: 'Japanese', restaurant_id: '6' },
  // ];

  allItems: Item[] = [
    // {
      
    //   thumbnail: 'assets/dishes/kadai_paneer.png',
    //   desc: 'A delightful Indian dish with paneer and a rich gravy, perfect for any occasion.',
    //   _id: '1',
    //   name: 'Kadai Paneer',
    //   price: 250,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '1', // Restaurant ID for 'Stayfit Kitchen'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '4',
    //   thumbnail: 'assets/dishes/dosa.jpg',
    //   desc: 'Healthy and delicious Oats Dosa served with chutney and sambar.',
    //   _id: '2',
    //   name: 'Oats Dosa',
    //   price: 200,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '1', // Restaurant ID for 'Stayfit Kitchen'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '2',
    //   thumbnail: 'assets/dishes/burger.jpg',
    //   desc: 'Savor the taste of our mouthwatering Cheese Burger, a true delight for burger lovers.',
    //   _id: '3',
    //   name: 'Cheese Burger',
    //   price: 150,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '1', // Restaurant ID for 'Stayfit Kitchen'
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '1',
    //   thumbnail: 'assets/dishes/nan.jpg',
    //   desc: 'Soft and buttery Naan served with delectable paneer curry.',
    //   _id: '4',
    //   name: 'Butter Naan with Paneer',
    //   price: 200,
    //   rating: 0,
    //   status: false,
    //   restaurant_id: '1', // Restaurant ID for 'Stayfit Kitchen'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '2',
    //   thumbnail: 'assets/dishes/pasta.jpeg',
    //   desc: 'Indulge in the rich and creamy Creamy Alfredo Pasta, a classic Italian favorite.',
    //   _id: '5',
    //   name: 'Creamy Alfredo Pasta',
    //   price: 250,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '1', // Restaurant ID for 'Stayfit Kitchen'
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '6',
    //   thumbnail: 'assets/dishes/chinese2.jpg',
    //   desc: 'Enjoy the delectable Steamed Chinese Momo, a perfect blend of flavors.',
    //   _id: '6',
    //   name: 'Steamed Chinese Momo',
    //   price: 160,
    //   rating: 0,
    //   status: false,
    //   restaurant_id: '2', // Restaurant ID for 'Healthy Bites'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '3',
    //   thumbnail: 'assets/dishes/hakka_chowmein.jpg',
    //   desc: 'Savor the taste of our delicious Hakka Chowmein, a popular Chinese dish.',
    //   _id: '7',
    //   name: 'Hakka Chowmein',
    //   price: 200,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '1', // Restaurant ID for 'Stayfit Kitchen'
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '5',
    //   thumbnail: 'assets/dishes/egg_fry.jpg',
    //   desc: 'Spicy and flavorful Spicy Egg Fry, a must-try dish for egg lovers.',
    //   _id: '8',
    //   name: 'Spicy Egg Fry',
    //   price: 60,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '2', // Restaurant ID for 'Healthy Bites'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '5',
    //   thumbnail: 'assets/dishes/nachos.jpg',
    //   desc: 'Macho Nachos with Salsa, a tantalizing combination of flavors and textures.',
    //   _id: '9',
    //   name: 'Macho Nachos with Salsa',
    //   price: 399,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '2', // Restaurant ID for 'Healthy Bites'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '8',
    //   thumbnail: 'assets/dishes/gaz.jpg',
    //   desc: 'Warm and comforting Tomato Soup, a perfect appetizer for any meal.',
    //   _id: '10',
    //   name: 'Tomato Soup',
    //   price: 120,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '3', // Restaurant ID for 'Kolkata Roll Corner'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '10',
    //   thumbnail: 'assets/dishes/veg_roll.jpg',
    //   desc: 'Mexican Veggie Roll with a medley of fresh vegetables and zesty flavors.',
    //   _id: '11',
    //   name: 'Mexican Veggie Roll',
    //   price: 120,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '3', // Restaurant ID for 'Kolkata Roll Corner'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '9',
    //   thumbnail: 'assets/dishes/burger.jpg',
    //   desc: 'Classic beef burger with cheese, lettuce, and special sauce.',
    //   _id: '12',
    //   name: 'Cheese Burger',
    //   price: 180,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '3', // Restaurant ID for 'Kolkata Roll Corner'
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '12',
    //   thumbnail: 'assets/dishes/chicken_burger.jpg',
    //   desc: 'Juicy chicken burger with mayo, tomatoes, and onions.',
    //   _id: '13',
    //   name: 'Chicken Burger',
    //   price: 200,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '4', // Restaurant ID for 'Spice of India'
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '12',
    //   thumbnail: 'assets/dishes/chocolate_cake.png',
    //   desc: 'Rich and creamy Chocolate Cake, a delightful treat for all chocolate lovers.',
    //   _id: '14',
    //   name: 'Chocolate Cake',
    //   price: 350,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '4', // Restaurant ID for 'Spice of India'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '12',
    //   thumbnail: 'assets/dishes/icecream_bowl.png',
    //   desc: 'Assorted ice cream flavors - vanilla, chocolate, and strawberry.',
    //   _id: '15',
    //   name: 'Ice Cream Bowl',
    //   price: 120,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '4', // Restaurant ID for 'Spice of India'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '13',
    //   thumbnail: 'assets/dishes/continental.png',
    //   desc: 'Experience the flavors of our scrumptious Continental Delight, a perfect fusion dish.',
    //   _id: '16',
    //   name: 'Continental Delight',
    //   price: 220,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '4', // Restaurant ID for 'Spice of India'
    //   variation: false,
    //   veg: true
    // },

    // {
    //   : '15',
    //   thumbnail: 'assets/dishes/margherita.jpg',
    //   desc: 'Classic Margherita Pizza with fresh tomatoes, mozzarella, and basil.',
    //   _id: '17',
    //   name: 'Margherita Pizza',
    //   price: 200,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '5', // Restaurant ID for the Pizza Hub
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '15',
    //   thumbnail: 'assets/dishes/pepperoni.jpg',
    //   desc: 'Savory Pepperoni Pizza topped with delicious pepperoni slices and cheese.',
    //   _id: '18',
    //   name: 'Pepperoni Pizza',
    //   price: 250,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '5', // Restaurant ID for the Pizza Hub
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '16',
    //   thumbnail: 'assets/dishes/hawaiian.jpg',
    //   desc: 'Hawaiian Pizza with ham, pineapple, and cheese for a sweet and savory combo.',
    //   _id: '19',
    //   name: 'Hawaiian Pizza',
    //   price: 230,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '5', // Restaurant ID for the Pizza Hub
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '16',
    //   thumbnail: 'assets/dishes/veggie.png',
    //   desc: 'Veggie Supreme Pizza loaded with fresh vegetables and gooey cheese.',
    //   _id: '20',
    //   name: 'Veggie Supreme Pizza',
    //   price: 220,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '5', // Restaurant ID for the Pizza Hub
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '16',
    //   thumbnail: 'assets/dishes/bbq-chicken.jpg',
    //   desc: 'Delicious BBQ Chicken Pizza with tender chicken and tangy barbecue sauce.',
    //   _id: '21',
    //   name: 'BBQ Chicken Pizza',
    //   price: 260,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '5', // Restaurant ID for the Pizza Hub
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '14',
    //   thumbnail: 'assets/dishes/spanish_pizza.png',
    //   desc: 'Spicy Spanish Pizza with jalapenos, ground beef, and a burst of flavors.',
    //   _id: '22',
    //   name: 'Spanish Pizza',
    //   price: 240,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '5', // Restaurant ID for the Pizza Hub
    //   variation: false,
    //   veg: false
    // },
    // {
    //   : '17',
    //   thumbnail: 'assets/dishes/gaz.jpg',
    //   desc: 'Warm and comforting Tomato Soup, a perfect appetizer for any meal.',
    //   _id: '23',
    //   name: 'Tomato Soup',
    //   price: 120,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '6', // Restaurant ID for 'Kolkata Roll'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '19',
    //   thumbnail: 'assets/dishes/veg_roll.jpg',
    //   desc: 'Mexican Veggie Roll with a medley of fresh vegetables and zesty flavors.',
    //   _id: '24',
    //   name: 'Mexican Veggie Roll',
    //   price: 120,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '6', // Restaurant ID for 'Kolkata Roll'
    //   variation: false,
    //   veg: true
    // },
    // {
    //   : '18',
    //   thumbnail: 'assets/dishes/burger.jpg',
    //   desc: 'Classic beef burger with cheese, lettuce, and special sauce.',
    //   _id: '25',
    //   name: 'Cheese Burger',
    //   price: 180,
    //   rating: 0,
    //   status: true,
    //   restaurant_id: '6', // Restaurant ID for 'Kolkata Roll Corner'
    //   variation: false,
    //   veg: false
    // },
  ];

  allAddresses: Address[] = [
    new Address(28.6318545, 77.2203533, "Rajiv Chowk, Delhi, India", "Connaught Place", "Delhi", "Home", "1"),
    new Address(28.655971, 77.230876, "Chandni Chowk, Delhi, India", "Chandni Chowk Market", "Delhi", "Work", "2"),
    new Address(28.649944693035188, 77.23961776224988, "Delhi, India", "Delhi", "Delhi", "Home", "3"),
    new Address(12.9715987, 77.59456269999998, "Bangalore Center, Bangalore, India", "Bangalore", "Bangalore", "Work", "4"),
    new Address(12.9715987, 77.59456269999998, "MG Road, Bangalore, India", "MG Road", "Bangalore", "MG Road Branch", "5"),
    new Address(22.572646, 88.36389500000002, "Park Street, Kolkata, India", "Park Street", "Kolkata", "Work", "6"),
    new Address(22.572646, 88.36389500000002, "Howrah, Kolkata, India", "Howrah", "Kolkata", "Howrah Center", "7"),
    new Address(18.921984, 72.834654, "Gateway of India, Mumbai, India", "Gateway of India", "Mumbai", "Gateway of India", "8"),
    new Address(19.055369, 72.830835, "Bandra, Mumbai, India", "Bandra", "Mumbai", "Bandra Center", "9"),
    new Address(13.048043, 80.258467, "Marina Beach, Chennai, India", "Marina Beach", "Chennai", "Marina Beach", "10"),
    new Address(13.040073, 80.215494, "T Nagar, Chennai, India", "T Nagar", "Chennai", "Home", "11"),
  ];


  allOrders: Order[] = [];

  // allOrders: Order[] = [
  //   {
  //     address: new Address(
  //       28.6318545, 
  //       77.2203533, 
  //       "Rajiv Chowk, Delhi, India", 
  //       "Connaught Place", 
  //       "Delhi", 
  //       "Home", 
  //       "1"
  //     ),
  //     restaurant_id: "3",
  //     user: {
  //       email: "nykz786@gmail.com",
  //       phone: "9101000000",
  //       name: "Nikhil Agarwal",
  //       id: "1",
  //       type: "user",
  //       status: "active",
  //     },
  //     order: [
  //       {
  //         category_id: "10",
  //         cover: "assets/dishes/10.jpeg",
  //         desc: "Mexican Veggie Roll with a medley of fresh vegetables and zesty flavors.",
  //         id: "11",
  //         name: "Mexican Veggie Roll",
  //         price: 120,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "3",
  //         variation: false,
  //         veg: true,
  //         quantity: 1,
  //       },
  //     ],
  //     total: 120,
  //     grandTotal: 140,
  //     deliveryCharge: 20,
  //     status: "Delivered",
  //     payment_status: true,
  //     payment_mode: "COD",
  //     discount: 0,
  //     id: "4",
  //     user_id: "1",
  //     instruction: "Less spicy",
  //     created_at: "Jul 28, 2023 2:50 PM",
  //     updated_at: "Jul 28, 2023 2:50 PM",
  //     restaurant: {
  //       id: "3",
  //       cover: "assets/restaurants/3.jpg",
  //       name: "Kolkata Roll Corner",
  //       cuisines: ["Bengali", "Continental"],
  //       rating: 5,
  //       delivery_time: 25,
  //       distance: 2.5,
  //       price: 100,
  //       latitude: 22.556437,
  //       longitude: 88.353179,
  //       address: "Elliot Road, Kolkata, India",
  //     },
  //     payment_id: "",
  //     rider: undefined,//new User('abc@gmail.com', '9101000003', 'Ravi S', '4', 'rider', 'active', null, 'DL05DL4321', 28.633255, 77.219487, 'active'),
  //     rider_id: '4',
  //   },    
  //   {
  //     address: new Address(
  //       28.6318545, 
  //       77.2203533, 
  //       "Rajiv Chowk, Delhi, India", 
  //       "Connaught Place", 
  //       "Delhi", 
  //       "Home", 
  //       "3"
  //     ),
  //     restaurant_id: "5",
  //     user: {
  //       email: "nykz786@gmail.com",
  //       phone: "9101000000",
  //       name: "Nikhil Agarwal",
  //       id: "1",
  //       type: "user",
  //       status: "active",
  //     },
  //     order: [
  //       {
  //         category_id: "15",
  //         cover: "assets/dishes/margherita.jpg",
  //         desc: "Classic Margherita Pizza with fresh tomatoes, mozzarella, and basil.",
  //         id: "17",
  //         name: "Margherita Pizza",
  //         price: 200,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "5",
  //         variation: false,
  //         veg: true,
  //         quantity: 1,
  //       },
  //       {
  //         category_id: "15",
  //         cover: "assets/dishes/pepperoni.jpg",
  //         desc: "Savory Pepperoni Pizza topped with delicious pepperoni slices and cheese.",
  //         id: "18",
  //         name: "Pepperoni Pizza",
  //         price: 250,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "5",
  //         variation: false,
  //         veg: false,
  //         quantity: 1,
  //       },
  //       {
  //         category_id: "16",
  //         cover: "assets/dishes/bbq-chicken.png",
  //         desc: "Delicious BBQ Chicken Pizza with tender chicken and tangy barbecue sauce.",
  //         id: "21",
  //         name: "BBQ Chicken Pizza",
  //         price: 260,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "5",
  //         variation: false,
  //         veg: false,
  //         quantity: 2,
  //       },
  //     ],
  //     total: 970,
  //     grandTotal: 990,
  //     deliveryCharge: 20,
  //     status: "Delivered",
  //     payment_status: true,
  //     payment_mode: "COD",
  //     discount: 0,
  //     id: "3",
  //     user_id: "1",
  //     instruction: "",
  //     created_at: "Jul 27, 2023 8:53 PM",
  //     updated_at: "Jul 27, 2023 8:53 PM",
  //     restaurant: {
  //       id: "5",
  //       cover: "assets/restaurants/pizza.jpg",
  //       name: "Pizza Hub",
  //       cuisines: ["Italian", "Indian", "Spanish"],
  //       rating: 4.6,
  //       delivery_time: 20,
  //       distance: 1.8,
  //       price: 150,
  //       latitude: 28.653237,
  //       longitude: 77.237436,
  //       address: "Lal Qila, Chandni Chowk, Delhi, 110006",
  //     },
  //     payment_id: "",
  //     rating: {
  //       rate_restaurant: 4,
  //       comment_restaurant: 'Nice food!',
  //       rate_rider: 5,
  //       comment_rider: 'Delivery was quick...before time.'
  //     },
  //     rider: undefined,//new User('xyz@gmail.com', '9101000004', 'Xavier', '5', 'rider', 'active', null, 'DL05DL3322', 28.633255, 77.219487, 'active'),
  //     rider_id: '5',
  //   },  
  //   {
  //     address: new Address(
  //       28.6318545, 
  //       77.2203533, 
  //       "Rajiv Chowk, Delhi, India", 
  //       "Connaught Place", 
  //       "Delhi", 
  //       "Home", 
  //       "2"
  //     ),
  //     restaurant_id: "4",
  //     user: {
  //       email: "nykz786@gmail.com",
  //       phone: "9101000000",
  //       name: "Nikhil Agarwal",
  //       id: "1",
  //       type: "user",
  //       status: "active",
  //     },
  //     order: [
  //       {
  //         category_id: "12",
  //         cover: "assets/dishes/chocolate_cake.png",
  //         desc: "Rich and creamy Chocolate Cake, a delightful treat for all chocolate lovers.",
  //         id: "14",
  //         name: "Chocolate Cake",
  //         price: 350,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "4",
  //         variation: false,
  //         veg: true,
  //         quantity: 1,
  //       },
  //       {
  //         category_id: "12",
  //         cover: "assets/dishes/icecream_bowl.png",
  //         desc: "Assorted ice cream flavors - vanilla, chocolate, and strawberry.",
  //         id: "15",
  //         name: "Ice Cream Bowl",
  //         price: 120,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "4",
  //         variation: false,
  //         veg: true,
  //         quantity: 6,
  //       },
  //     ],
  //     total: 1070,
  //     grandTotal: 1090,
  //     deliveryCharge: 20,
  //     status: "Picked",
  //     payment_status: true,
  //     payment_mode: "COD",
  //     discount: 0,
  //     id: "2",
  //     user_id: "1",
  //     instruction: "",
  //     created_at: "Jul 27, 2023 8:41 PM",
  //     updated_at: "Jul 27, 2023 8:41 PM",
  //     restaurant: {
  //       id: "4",
  //       cover: "assets/restaurants/spiceofindia.png",
  //       name: "Spice of India",
  //       cuisines: ["Indian", "Chinese"],
  //       rating: 4.8,
  //       delivery_time: 30,
  //       distance: 3.2,
  //       price: 120,
  //       latitude: 28.652982,
  //       longitude: 77.193031,
  //       address: "Pusa Road, New Delhi, India",
  //     },
  //     payment_id: "",
  //     rider: undefined,//new User('abc@gmail.com', '9101000003', 'Ravi S', '4', 'rider', 'active', null, 'DL05DL4321', 28.648626, 77.199239, 'active'),
  //     rider_id: '4',
  //   },      
  //   {
  //     address: new Address(
  //       28.6318545, 
  //       77.2203533, 
  //       "Rajiv Chowk, Delhi, India", 
  //       "Connaught Place", 
  //       "Delhi", 
  //       "Home", 
  //       "2"
  //     ),
  //     restaurant_id: "1",
  //     user: {
  //       email: "nykz786@gmail.com",
  //       phone: "9101000000",
  //       name: "Nikhil Agarwal",
  //       id: "1",
  //       type: "user",
  //       status: "active",
  //     },
  //     order: [
  //       {
  //         category_id: "1",
  //         cover: "assets/dishes/nan.jpg",
  //         desc: "Soft and buttery Naan served with delectable paneer curry.",
  //         id: "4",
  //         name: "Butter Naan with Paneer",
  //         price: 200,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "1",
  //         variation: false,
  //         veg: true,
  //         quantity: 1,
  //       },
  //       {
  //         category_id: "2",
  //         cover: "assets/dishes/pasta.jpg",
  //         desc: "Indulge in the rich and creamy Creamy Alfredo Pasta, a classic Italian favorite.",
  //         id: "5",
  //         name: "Creamy Alfredo Pasta",
  //         price: 250,
  //         rating: 0,
  //         status: true,
  //         restaurant_id: "1",
  //         variation: false,
  //         veg: false,
  //         quantity: 1,
  //       },
  //     ],
  //     total: 450,
  //     grandTotal: 470,
  //     deliveryCharge: 20,
  //     status: "Cancelled",
  //     payment_status: true,
  //     payment_mode: "COD",
  //     discount: 0,
  //     id: "1",
  //     user_id: "1",
  //     instruction: "",
  //     created_at: "Jul 27, 2023 8:09 PM",
  //     updated_at: "Jul 27, 2023 8:09 PM",
  //     restaurant: {
  //       id: "1",
  //       cover: "assets/restaurants/1.jpg",
  //       name: "Stayfit Kitchen",
  //       cuisines: ["Indian", "Italian", "Mexican"],
  //       rating: 5,
  //       delivery_time: 25,
  //       distance: 2.5,
  //       price: 100,
  //       latitude: 28.633255,
  //       longitude: 77.219487,
  //       address: "M-Block, Connaught Place, New Delhi, India",
  //     },
  //     payment_id: "",
  //   },   
  // ];
  
  allChats: any[] = [
    {
      id: '1',
      message: 'I am facing an issue with my order.',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T08:30:00.000Z',
      orderId: '2'
    },
    {
      id: '2',
      message: 'Sure, I\'ll assist you with that. What seems to be the problem?',
      senderType: 'admin',
      senderId: '56789',
      timestamp: '2023-07-28T08:35:00.000Z',
      orderId: '2'
    },
    {
      id: '3',
      message: 'My order is delayed and hasn\'t arrived yet.',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T09:00:00.000Z',
      orderId: '2'
    },
    {
      id: '4',
      message: 'Apologies for the delay. Let me check the status of your order.',
      senderType: 'admin',
      senderId: '56789',
      timestamp: '2023-07-28T09:10:00.000Z',
      orderId: '2'
    },
    {
      id: '5',
      message: 'Thank you for your assistance.',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T09:15:00.000Z',
      orderId: '2'
    },

    {
      id: '6',
      message: 'I am facing an issue with my order.',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T08:30:00.000Z',
      orderId: '3'
    },
    {
      id: '7',
      message: 'We apologize for any inconvenience caused. Please let us know the problem in detail so that we can assist you better.',
      senderType: 'admin',
      senderId: '56789',
      timestamp: '2023-07-28T08:35:00.000Z',
      orderId: '3'
    },
    {
      id: '8',
      message: 'My order arrived, but the items were missing.',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T09:00:00.000Z',
      orderId: '3'
    },
    {
      id: '9',
      message: 'We apologize for the oversight. Can you please provide the details of the missing items?',
      senderType: 'admin',
      senderId: '56789',
      timestamp: '2023-07-28T09:10:00.000Z',
      orderId: '3'
    },

    {
      id: '10',
      message: 'My order was delivered on time. Thank you!',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T12:30:00.000Z',
      orderId: '4'
    },
    {
      id: '11',
      message: 'You\'re welcome! We strive to provide the best service. If you have any other questions, feel free to ask.',
      senderType: 'admin',
      senderId: '56789',
      timestamp: '2023-07-28T12:35:00.000Z',
      orderId: '4'
    },
    {
      id: '12',
      message: 'I am facing an issue with my delivered order. The food was not properly packed and leaked during transit.',
      senderType: 'user',
      senderId: '1',
      timestamp: '2023-07-28T13:00:00.000Z',
      orderId: '4'
    },
    {
      id: '13',
      message: 'We apologize for the inconvenience. Please accept our sincere apologies. We will investigate and take necessary actions to prevent this in the future.',
      senderType: 'admin',
      senderId: '56789',
      timestamp: '2023-07-28T13:10:00.000Z',
      orderId: '4'
    },
  ];

  // allCoupons: Coupon[] = [
  //   {
  //     id: '1',
  //     code: 'TRYNEW',
  //     discount: 20,
  //     isPercentage: true,
  //     description: 'Use code TRYNEW & get 20% off',
  //     isActive: true,
  //     expiryDate: "2030-08-15T18:30:00",
  //     minimumOrderAmount: 499,
  //     upto_discount: 200,
  //     terms: [
  //       'Offer is valid only on select restaurants',
  //       'Coupon code can be applied only once in 2hr on this restaurant',
  //       'Other T&Cs amy apply',
  //     ],
  //   },
  //   {
  //     id: '2',
  //     code: 'FREESHIP',
  //     discount: 100,
  //     isPercentage: false,
  //     description: 'Flat ' + this.currency + '100 off',
  //     isActive: true,
  //     expiryDate: "2030-09-30T23:59:59",
  //     terms: [
  //       'Valid for all users',
  //       'No minimum order amount required',
  //       'Limited time offer',
  //     ],
  //   },
  //   {
  //     id: '3',
  //     code: 'SALE50',
  //     discount: 50,
  //     isPercentage: true,
  //     description: 'Big Sale - Flat 50% off on everything',
  //     isActive: true,
  //     expiryDate: "2030-08-31T23:59:59",
  //     minimumOrderAmount: 1000,
  //     upto_discount: 550,
  //     terms: [
  //       'Valid for first-time users',
  //       'Minimum order amount ' + this.currency + '1000',
  //       'Maximum discount up to ' + this.currency + '550',
  //     ],
  //   },
  // ];
  
}