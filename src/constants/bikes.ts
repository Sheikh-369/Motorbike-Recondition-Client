// src/constants/bikes.ts

export interface Bike {
  id: number;
  name: string;
  price: number;
  brand: string;
  year: number;
  engine: string;
  mileage: string;
  weight: string;
  condition: string;
  isNew: boolean;
  image: string;
  type: string;
}

export const ALL_BIKES: Bike[] = [
  { id: 1, name: "Ducati Panigale V4 S", price: 28950, brand: "Ducati", year: 2023, engine: "1103 CC", mileage: "1,240 MI", weight: "174 KG", condition: "Showroom", isNew: true, image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87", type: "Superbike" },
  { id: 2, name: "BMW S1000RR M-Sport", price: 24500, brand: "BMW", year: 2022, engine: "999 CC", mileage: "3,890 MI", weight: "193 KG", condition: "Excellent", isNew: false, image: "https://images.unsplash.com/photo-1614165933026-0750fcd503e8", type: "Superbike" },
  { id: 3, name: "Kawasaki Ninja H2", price: 34200, brand: "Kawasaki", year: 2021, engine: "998 CC SC", mileage: "840 MI", weight: "216 KG", condition: "Collector", isNew: true, image: "https://images.unsplash.com/photo-1615172282427-9a57ef2d142e", type: "Superbike" },
  { id: 4, name: "Triumph Speed Triple", price: 17800, brand: "Triumph", year: 2023, engine: "1160 CC", mileage: "450 MI", weight: "198 KG", condition: "Pristine", isNew: true, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc", type: "Naked" },
  { id: 5, name: "Yamaha YZF-R1M", price: 26999, brand: "Yamaha", year: 2022, engine: "998 CC", mileage: "1,100 MI", weight: "201 KG", condition: "Showroom", isNew: false, image: "https://images.unsplash.com/photo-1449490126689-5c9f894553fd", type: "Superbike" },
  { id: 6, name: "Honda CBR1000RR-R", price: 28500, brand: "Honda", year: 2023, engine: "1000 CC", mileage: "210 MI", weight: "201 KG", condition: "New", isNew: true, image: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f", type: "Superbike" }
];