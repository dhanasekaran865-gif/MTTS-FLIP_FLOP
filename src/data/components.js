export const COMPONENTS = [
  {
    id: 'satellite-dish',
    name: 'SATELLITE DISH ANTENNA',
    shortName: 'Satellite Dish',
    tag: 'RF & SPACE LINK',
    symbol: 'DISH',
    whatIsIt:
      'An antenna shaped like a curved bowl or dish that sends and receives wireless signals from space.',
    howDoesItWork:
      'Think of it like a mirror for invisible radio waves. Its curved bowl collects weak signals from a satellite and bounces them right onto one central sensor.',
    whereUsed:
      'Satellite TV dishes at home, space communication stations, and high-speed satellite internet.',
    image: './images/satellite-dish/photo-1.jpg',
  },
  {
    id: 'radar-antenna',
    name: 'RADAR ANTENNA',
    shortName: 'Radar Antenna',
    tag: 'DETECTION & SENSING',
    symbol: 'RADAR',
    whatIsIt:
      'A rotating antenna system that uses invisible radio waves to spot distant objects.',
    howDoesItWork:
      'It works like an echo in a canyon. The antenna sends out a pulse of radio waves, and when those waves bounce off an airplane or ship, it listens for the echo to find its location.',
    whereUsed:
      'Airports for air-traffic control, weather storm tracking, ships, and coastal navigation.',
    image: './images/radar-antenna/photo-2.jpg',
  },
  {
    id: 'led',
    name: 'LED',
    shortName: 'LED',
    tag: 'LIGHT EMITTER',
    symbol: 'LED',
    whatIsIt:
      'A tiny electronic component (Light Emitting Diode) that glows brightly with very little power.',
    howDoesItWork:
      'Think of it like a tiny one-way light bulb. When electricity flows through it in the right direction, special material inside lights up immediately without getting hot.',
    whereUsed:
      'TV and phone screens, traffic lights, device power indicators, and modern room lighting.',
    image: './images/led/photo-2.jpg',
  },
  {
    id: 'resistor',
    name: 'RESISTOR',
    shortName: 'Resistor',
    tag: 'CURRENT CONTROL',
    symbol: 'Ω',
    whatIsIt:
      'A small striped cylinder that controls how much electricity flows through a circuit.',
    howDoesItWork:
      'Imagine squeezing a water hose to slow down the splash. A resistor gently slows down electric current so delicate parts like LEDs do not burn out.',
    whereUsed:
      'Almost every electronic circuit board, from simple toys and radios to computers and phones.',
    image: './images/resistor/photo-1.jpg',
  },
  {
    id: 'diode',
    name: 'DIODE',
    shortName: 'Diode',
    tag: 'ONE-WAY VALVE',
    symbol: '→|',
    whatIsIt:
      'A semiconductor component that acts like a strict traffic cop for electricity.',
    howDoesItWork:
      'Think of it like a one-way turnstile gate. Electric current can pass through easily in the forward direction, but it is blocked from flowing backward.',
    whereUsed:
      'Phone chargers, power adapters, radios, and circuits that protect electronics from reverse batteries.',
    image: './images/diode/photo-1.jpg',
  },
  {
    id: 'capacitor',
    name: 'CAPACITOR',
    shortName: 'Capacitor',
    tag: 'ENERGY STORAGE',
    symbol: '||',
    whatIsIt:
      'A small electronic component that stores electrical energy for a short time and releases it quickly.',
    howDoesItWork:
      'Think of it like a tiny rechargeable water tank. It fills up fast with electric charge and releases a quick burst whenever the circuit needs smooth, steady power.',
    whereUsed:
      'Camera flashes, power supplies, audio speakers, and signal filters inside radios.',
    image: './images/capacitor/photo-1.jpg',
  },
  {
    id: 'transistor',
    name: 'TRANSISTOR',
    shortName: 'Transistor',
    tag: 'SWITCH & AMPLIFIER',
    symbol: 'BJT',
    whatIsIt:
      'A three-legged semiconductor device that acts as an electronic switch or signal booster.',
    howDoesItWork:
      'Think of it like a tap handle: a tiny push on the middle pin controls a much bigger flow of electricity, letting it switch signals fast or make weak sounds louder.',
    whereUsed:
      'Computer processors (billions inside one chip!), audio amplifiers, radios, and smartphones.',
    image: './images/transistor/photo-1.jpg',
  },
  {
    id: 'waveguide',
    name: 'WAVEGUIDE',
    shortName: 'Waveguide',
    tag: 'MICROWAVE PATH',
    symbol: 'RF',
    whatIsIt:
      'A hollow metal tube specially shaped to carry high-frequency microwave signals.',
    howDoesItWork:
      'Think of it like a speaking tube or hallway for microwaves. Instead of letting signals leak into the air, the smooth metal walls bounce them cleanly from one point to another.',
    whereUsed:
      'Radar towers, satellite ground stations, and high-power microwave communication equipment.',
    image: './images/waveguide/photo-1.jpg',
  },
];

export const COMPONENT_MAP = Object.fromEntries(
  COMPONENTS.map((comp) => [comp.id, comp])
);
