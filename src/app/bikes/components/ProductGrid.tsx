import BikeCard from "./BikeCard";

export default function ProductGrid({ bikes }: { bikes: any[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-10">
      {bikes.map((bike) => (
        <BikeCard 
          key={bike.id} 
          id={bike.id} // Passing the ID here
          {...bike} 
          price={`$${bike.price.toLocaleString()}`} 
          mileage={typeof bike.mileage === 'number' ? `${bike.mileage.toLocaleString()} MI` : bike.mileage}
        />
      ))}
    </div>
  );
}