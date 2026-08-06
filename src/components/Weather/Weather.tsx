import RainComponent from "./RainComponent"


type RainPreset = {
    numDrops: number,
    speed: number | [number, number],
    length: number | [number, number],
    width: number,
    opacity: number | [number, number],
    wind: number,
    color: string
}

const rainPresets: Record<string, RainPreset> = {
    drizzle: {
        numDrops: 50,
        speed: [2, 5],
        length: [8, 14],
        width: 1,
        opacity: [0.1, 0.5],
        wind: 0,
        color: "#fafafa",
    },

    lightRain: {
        numDrops: 100,
        speed: [5, 9],
        length: [5, 10],
        width: 1,
        opacity: [0.35, 0.65],
        wind: 0,
        color: "#fafafa",
    },

    rain: {
        numDrops: 150,
        speed: [8, 14],
        length: [5, 15],
        width: 1,
        opacity: [0.1, 0.7],
        wind: 0,
        color: "#fafafa",
    },

    heavyRain: {
        numDrops: 250,
        speed: [14, 22],
        length: [18, 32],
        width: 2,
        opacity: [0.65, 0.95],
        wind: 0,
        color: "#fafafa",
    },

    thunderstorm: {
        numDrops: 300,
        speed: [18, 28],
        length: [22, 38],
        width: 3,
        opacity: [0.75, 1],
        wind: 0,
        color: "#fafafa",
    },

    storm: {
        numDrops: 500,
        speed: [22, 35],
        length: [28, 48],
        width: 4,
        opacity: [0.8, 1],
        wind: 0,
        color: "#fafafa",
    },
};


const rainDescriptionMap: Record<string, keyof typeof rainPresets> = {
    "light intensity drizzle": "drizzle",
    "drizzle": "drizzle",
    "heavy intensity drizzle": "lightRain",

    "light rain": "lightRain",
    "moderate rain": "rain",
    "rain": "rain",
    "heavy intensity rain": "heavyRain",
    "very heavy rain": "heavyRain",
    "extreme rain": "storm",

    "light thunderstorm": "thunderstorm",
    "thunderstorm": "thunderstorm",
    "heavy thunderstorm": "storm",
    "thunderstorm with light rain": "thunderstorm",
    "thunderstorm with rain": "thunderstorm",
    "thunderstorm with heavy rain": "storm",
};


const Weather = ({typeWeather}: {typeWeather: string})=>
{

    const preset = rainPresets[rainDescriptionMap[typeWeather.toLowerCase()] ?? "rain"]

    return (
        <RainComponent
            numDrops={preset.numDrops}
            color={preset.color}
            opacity={preset.opacity}
            dropLength={preset.length}
            dropWidth={preset.width}
            key={typeWeather}
            speed={preset.speed}
            windFromLeft={false}
            zIndex={1000}
            wind={preset.wind}
        />
    )

}

export default Weather
