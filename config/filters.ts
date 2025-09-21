enum category {
  cotton,
  nylon,
  polister,
  wool
}

const filters = [
  {
    id: "size",
    name: "Size",
    options: [
      { value: "S", label: "S" },
      { value: "M", label: "M" },
      { value: "L", label: "L" },
      { value: "XL", label: "XL" },
      { value: "XLL", label: "XLL" },
    ],
  },
  {
    id: "category",
    name: "Category",
    options: [
      { value: category.cotton, label: "Cotton" },
      { value: category.nylon, label: "Nylon" },
      { value: category.polister, label: "Polister" },
      { value: category.wool, label: "Wool" },
    ],
  },
  {
    id: "color",
    name: "Color",
    options: [
      { value: "red", label: "Red" },
      { value: "blue", label: "Blue" },
      { value: "green", label: "Green" },
      { value: "black", label: "Black" },
      { value: "white", label: "White" },
    ],
  },
  {
    id: "price",
    name: "Price",
    options: [
      { value: "0-500", label: "₹0 - ₹500" },
      { value: "500-1000", label: "₹500 - ₹1000" },
      { value: "1000-2000", label: "₹1000 - ₹2000" },
      { value: "2000+", label: "₹2000+" },
    ],
  },
];

export default filters;