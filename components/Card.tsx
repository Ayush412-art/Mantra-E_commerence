import Image from "next/image";

interface cardProptype {
  icon: string;
  title: string;
  price: number;
  discount: number;
}

function Card(cardProp: cardProptype) {
  return (
    <div className="flex cursor-pointer items-center bg-blue border-2 border-gray-700 rounded-xl shadow-md p-4 w-72 min-w-[280px] mr-4 hover:shadow-lg transition-shadow duration-300">
      
      <div className="flex-shrink-0 w-20 h-20 relative">
        <Image
          src={cardProp.icon}
          alt={cardProp.title}
          fill
          className="object-fill"
        />
      </div>

      <div className="ml-4 flex flex-col justify-center">
        <h2 className="text-sm font-semibold dark:text-white text-gray-800 truncate">
          {cardProp.title}
        </h2>

        <div className="flex items-center space-x-2 mt-1">
          <p className="text-base font-bold text-green-600">
            ₹{cardProp.price}
          </p>
          {cardProp.discount > 0 && (
            <span className="text-xs text-gray-500 line-through">
              ₹{cardProp.price + cardProp.discount}
            </span>
          )}
        </div>

        {cardProp.discount > 0 && (
          <span className="text-xs px-2 py-1 text-center bg-amber-200 rounded-full text-red-500 font-medium mt-1">
            Save ₹{cardProp.discount}
          </span>
        )}
      </div>
    </div>
  );
}

export default Card;
