import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";


const bubbleData = [
  { name: "USA", coordinates: [-100, 40], value: 10 },
  { name: "China", coordinates: [104, 35], value: 20 },
  { name: "Brazil", coordinates: [-51, -10], value: 8 },
  { name: "Nigeria", coordinates: [8, 10], value: 7 },
  { name: "Australia", coordinates: [133, -25], value: 6 },
  { name: "Russia", coordinates: [100, 60], value: 9 },
  { name: "India", coordinates: [78, 22], value: 7 },
  { name: "Egypt", coordinates: [30, 26], value: 5 },
];

const WorldMapWithBubbles = () => {
  return (
    <ComposableMap projection="geoEqualEarth">
      <Geographies geography="./features.json">
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              fill={
                geo.properties.NAME === "China" ? "#6a0dad" : "#d9b3ff"
              }
              stroke="#fff"
              style={{
                default: { outline: "none" },
                hover: { fill: "#a96dfd", outline: "none" },
                pressed: { fill: "#6a0dad", outline: "none" },
              }}
            />
          ))
        }
      </Geographies>

      {bubbleData.map(({ name, coordinates, value }) => (
        <Marker key={name} coordinates={coordinates}>
          <circle
            r={value}
            fill="#8000ff"
            fillOpacity={0.7}
            stroke="#eceaef"
            strokeWidth={6}
          />
        </Marker>
      ))}
    </ComposableMap>
  );
};

export default WorldMapWithBubbles;