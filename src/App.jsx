import React,{useState} from 'react'
import './App.css'
import BikeCard from './BikeCard';

const bikeData = [
  { 
    id:1,
    title: 'Super Meteor 650',
    price: 'Rs. 3,78,900',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/super-meteor-650/motorcycles/home/motorcycle/motorcycle-landing.jpg',
    part1: 'Over the years, Royal Enfield has made exceptional contributions to the cruiser category with stylish motorcycles that have founded new, niche markets. Beginning in the mid-1950s, it was decades ahead',
    part2: ' of the cruiser genre being defined when it produced US export variants of the original Redditch Super Meteor twin, with what is today considered to be a strong cruiser profile',
  },
  {
    id:2,
    title: 'Hunter 350',
    price: 'Rs. 1,66,901',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/hunter-350/hunter-350-motorcycle-landing.jpg',
    part1: 'The Hunter 350 is a roadster motorcycle designed to rev through the city streets and gun down the motorways. The Hunter 350 offers a mileage of 36.5 kmpl. The Hunter 350 is a roadster motorcycle. The',
    part2: ' Royal Enfield Hunter 350 is powered by a 349cc BS6 engine which develops a power of 20.2 BHP and a torque of 27 Nm. With front disc and rear drum brakes, Royal Enfield Hunter 350 comes with an anti-locking braking system.',
  },
  {
    id:3,
    title: 'Scram 411',
    price: 'Rs. 2,03,000',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/scram/scram-411-landing.jpg',
    part1: 'The Scram 411 is powered by a 411-cc engine that generates a power of 24.3 BHP @ 6500 rpm and a torque of 32 Nm @ 4250±250 rpm ensuring that you overcome the most challenging terrains. With a single-c',
    part2: ' ylinder, 4 -troke, air-cooled engine type, this adventurer offers a staggering fuel efficiency of 33.33 kmpl.',
  },
  {
    id:4,
    title: 'Classic 350',
    price: 'Rs. 2,21,297',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/classic-350/landing/classic-350-motorcycle.jpg',
    part1: 'The Classic 350 offers ample torque with 20.2 BHP @ 6100 RPM and 27 Nm @ 4000 rpm. Assembled with a twin downtube spine frame for a comfortable ride, 350 cc engine type, 13 litres of fuel capacity, a ',
    part2: ' ground clearance of 170 mm and single and dual channel ABS.',
  },
  {
    id:5,
    title: 'Meteor',
    price: 'Rs. 2,17,469',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/landing/meteor-new-landing.jpeg',
    part1: "For the 2022 range, we've introduced the following variants:1. Fireball Matt Green - New matt green fuel tank - New side panel stickers - Matching green rim tapes 2. Fireball Blue - New gloss blue fue",
    part2: 'l tank - New tank and yellow-coloured side panel stickers - Logo matching yellow rim tapes 3.',
  },
  {
    id:6,
    title: 'Interceptor',
    price: 'Rs. 1,93,080',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/landing/continental-gt-new.jpg',
    part1: 'Inspired by the iconic 60’s Interceptor with its greatest following in the American west coast, fitting perfectly into the easy-going, fun narrative of the time, the new Interceptor 650 Twin reimagine',
    part2: 's the sun-drenched California beach lifestyle.',
  },
  {
    id:7,
    title: 'Continental Gt',
    price: 'Rs. 2,01,000',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/landing/continental-gt-new.jpg',
    part1: 'Drawing inspiration from the café racer culture of 1950s and 60s, the new Continental GT 650 Twin recaptures the spirit of our Continental GT 250. A design icon, the perfect blend of tradition & moder',
    part2: 'nity, with its sculpted tank, eager attitude and a tucked-in riding position.',
  },
  {
    id:8,
    title: 'Classic 350',
    price: 'Rs. 1,93,080',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/landing/royal-enfield-himalayan-motorcycles.jpg',
    part1: 'The Royal Enfield Himalayan is available in 6 colour options - Gravel Grey, Pine Green, Granite Black, Glacier Blue, Dune Brown, and Sleet Black. The Himalayan has an engine capacity of 411 cc. The ke',
    part2: 'rb weight of the Himalayan is 199 kg. The motorcycle is designed with a lower centre of gravity and a low seat height, making the motorcycle very nimble and agile to ride in various scenarios.',
  },
  {
    id:9,
    title: 'Bullet',
    price: 'Rs. 2,21,992',
    image: 'https://www.royalenfield.com/content/dam/royal-enfield/india/motorcycles/landing/bullet-350-landing.jpg',
    part1: 'What started in 1932 continues to deliver pure motorcycling experiences across generations of riders. Bullet, the quintessential Royal Enfield, is today the longest running motorcycle in history to be',
    part2: 'in continuous production.',
  },
  
];

const App = () => {
  const [bikes, setBikes] = useState(bikeData);

  const handleRemove = (id) => {
    setBikes(bikes.filter((bike) => bike.id !== id));
  };

  
  return (
  <main className="container">
    <header>
      <img src="./headerimg3.png" alt="Royal Enfield" className='header-image'/>
    </header>

    <section className="bike--app">
      {bikes.map((bike) => (
        <BikeCard
          key={bike.id}
          title={bike.title}
          price={bike.price}
          image={bike.image}
          part1={bike.part1}
          part2={bike.part2}
          onRemove={() => handleRemove(bike.id)}
        />
      ))}
    </section>

    {/* ✅ Clear List Button */}
    {bikes.length > 0 && (
      <div className="clear">
        <button className="clear-btn btn" onClick={() => setBikes([])}>
          Clear List
        </button>
      </div>  
    )}
  </main>
  );
};

export default App;
