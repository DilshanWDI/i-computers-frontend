import { useState } from "react"

export default function (props) {
    const [activeimage, setActiveimage] = useState(0)
    const images = props.images || []


    return (
        <div>
            <div className=" w-[500px] h-[600px] flex flex-col">
                <img className="w-full aspect-square object-cover border rounded-2xl " src={images[activeimage]} />
                <div className="h-[100px] w-full gap-4   flex items-center justify-center">
                    {images.map((item, index) => {
                        return (
                            <img
                                className={
                                    "w-[90px] h-[90px] cursor-pointer  " +
                                    (index === activeimage
                                        ? "border-4 border-accent rounded-2xl"
                                        : "")
                                }
                                onClick={() => {
                                    setActiveimage(index);
                                }}
                                src={item}
                                key={index}
                                alt={`Product image ${index + 1}`}
                            />
                        );
                    })}
                </div>

                


            </div>

            
        </div>
    )

}