import Jeans from '../../assets/jeans.png'
import Hoodie from '../../assets/hoodie.png'
import LeatherJacket from '../../assets/leather-jacket.png'
import Skirt from '../../assets/skirt.png'
import TShirt from '../../assets/tshirt.png'
import Sleepsuit from '../../assets/sleepsuit.png'
import Shirt from '../../assets/shirt.png'
import Dress from '../../assets/dress.png'
import Skater from '../../assets/skater.png'
import Sweater from '../../assets/sweater.png'
import BabyShirt from '../../assets/baby-shirt.png'
import ShirtDress from '../../assets/shirt-dress.png'

const products = [
  {
    id: 1,
    name: "Sports TShirt",
    image: TShirt,
    price: 999,
    oldPrice: 2000,
    onSale: true,
    newArrival: false,
    category: "Men",
  },
  {
    id: 2,
    name: "Slim Fit Jeans",
    image: Jeans,
    price: 1549,
    oldPrice: null,
    onSale: false,
    newArrival: true,
    category: "Men",
  },
  {
    id: 3,
    name: "Leather Jacket",
    image: LeatherJacket,
    price: 3549,
    oldPrice: 4999,
    onSale: false,
    newArrival: false,
    category: "Men",
  },
  {
    id: 4,
    name: "Skater Dress",
    image: Skater,
    price: 2649,
    oldPrice: 3900,
    onSale: true,
    newArrival: false,
    category: "Women",
  },

  {
    id: 5,
    name: "Baby Sleepsuit",
    image: Sleepsuit,
    price: 2500,
    oldPrice: null,
    onSale: false,
    newArrival: false,
    category: "Kids",
  },
  {
    id: 6,
    name: "Long Sleeve shirt",
    image: Shirt,
    price: 1500,
    oldPrice: null,
    onSale: false,
    newArrival: false,
    category: "Men",
  },
  {
    id: 7,
    name: "Floral Dress",
    image: Dress,
    price: 3500,
    oldPrice: null,
    onSale: false,
    newArrival: true,
    category: "Kids",
  },
  {
    id: 8,
    name: "Stripes Sweater",
    image: Sweater,
    price: 1500,
    oldPrice: 1999,
    onSale: true,
    newArrival: false,
    category: "Kids",
  },

  {
    id: 9,
    name: "Pink Skirt",
    image: Skirt,
    price: 999,
    oldPrice: 1599,
    onSale: false,
    newArrival: true,
    category: "Women",
  },
  {
    id: 10,
    name: "Baby Shirt",
    image: BabyShirt,
    price: 989,
    oldPrice: null,
    onSale: false,
    newArrival: true,
    category: "Kids",
  },
  {
    id: 11,
    name: "Hoodie",
    image: Hoodie,
    price: 1549,
    oldPrice: 1999,
    onSale: true,
    newArrival: false,
    category: "Men",
  },
  {
    id: 12,
    name: "Full Sleeve Shirt",
    image: ShirtDress,
    price: 999,
    oldPrice: 1299,
    onSale: true,
    newArrival: false,
    category: "Women",
  },
];

export default products;