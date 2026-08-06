import { useEffect, useRef } from "react"

type dropType = {
    element: HTMLElement,
    x: number,
    y: number,
    speed: number
}

type configRainType = {
    numDrops?: number,
    speed?: number | [number, number],
    dropWidth?: number,
    dropLength?: number | [number, number],
    color?: string,
    zIndex?: number
    wind?: number,
    opacity?: number | [number, number],
    blur?: number,
    windFromLeft?: boolean
}


const randomRange = (min: number, max: number): number=>
{
    return ((Math.random()*(max-min+1))+min)
}

const DEFAULT_DROP_LENGTH: number = 10
const DEFAULT_DROP_SPEED: number = 10
const DEFAULT_DROP_WIND: number = 0
const DEFAULT_DROP_COUNT: number = 200

const RainComponent = (props: configRainType)=>
{

    const rainRef = useRef<HTMLDivElement>(null)
    const animationId = useRef<number>(-1);

    let minSpeed: number;
    let maxSpeed: number;

    if(Array.isArray(props.speed))
    {
        [minSpeed, maxSpeed] = props.speed
    }else minSpeed = maxSpeed = (props.speed ?? DEFAULT_DROP_SPEED)


    useEffect(()=>
    {
        const container = rainRef.current
        if(!container) return;

        const drops: dropType[] = []

        for(let i = 0; i<(props.numDrops ?? DEFAULT_DROP_COUNT); i++)
        {
            const divEl = document.createElement("div")
            divEl.className = "drop"
            divEl.style.width = props.dropWidth + 'px'
            divEl.style.pointerEvents = 'none'

            if(Array.isArray(props.dropLength))
            {
                divEl.style.height = randomRange(props.dropLength[0], props.dropLength[1]) + 'px'
            }else divEl.style.height = (props.dropLength ?? DEFAULT_DROP_LENGTH) + 'px'

            divEl.style.position = "absolute"
            divEl.style.backgroundColor = (props.color ?? "rgba(255,255,255,1)")


            if(Array.isArray(props.opacity))
            {
                divEl.style.opacity = `${randomRange(props.opacity[0], props.opacity[1])}`
            }



            const drop: dropType = {
                element: divEl,
                x: randomRange(0, window.innerWidth),
                y: randomRange(-window.innerHeight, 0),
                speed: randomRange(minSpeed, maxSpeed)
            }

            divEl.style.transform = `translate(${drop.x}px, ${drop.y}px)`

            container.appendChild(divEl)
            drops.push(drop)
        }

        const animate = ()=>
        {
            for(const drop of drops)
            {
                if(props.windFromLeft)
                {
                    drop.x += (props.wind ?? DEFAULT_DROP_WIND)
                }drop.x -= (props.wind ?? DEFAULT_DROP_WIND)

                drop.y += drop.speed

                if(drop.y > window.innerHeight)
                {
                    drop.x = randomRange(0, window.innerWidth)
                    drop.y = randomRange(-window.innerHeight, 0)
                    drop.speed = randomRange(minSpeed, maxSpeed)
                }
                const angle = Math.atan2(drop.speed, (props.wind ?? DEFAULT_DROP_SPEED)) * 180 / Math.PI * -1
                drop.element.style.transform = `translate(${drop.x}px, ${drop.y}px) rotate(${angle+90}deg)`
            }
            animationId.current = requestAnimationFrame(animate)
        }

        animate()

        return ()=>
        {
            if(animationId.current) cancelAnimationFrame(animationId.current)
            container.replaceChildren()
        }

    }, [props.numDrops])


    return (
        <div ref={rainRef}
            style={{
                position: "fixed",
                inset: "0",
                width: "100vw",
                height: "100vh",
                overflow: "hidden",
                pointerEvents: "none",
                zIndex: props.zIndex,
            }}
        ></div>
    )
}

export default RainComponent
