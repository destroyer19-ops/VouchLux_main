'use client';

import { TypeAnimation } from 'react-type-animation';

const AnimatedTagline = () => {
  return (
    <TypeAnimation
      sequence={[
        'Functional.',
        1500,
        'Durable.',
        1500,
        'Luxurious.',
        1500,
        'Smart.',
        1500,
      ]}
      wrapper="span"
      speed={50}
      className="text-lg md:text-xl mb-8 inline-block"
      repeat={Infinity}
    />
  );
};

export default AnimatedTagline;
