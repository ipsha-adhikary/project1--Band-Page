import React from 'react'
import flipkart from "../../public/flipkart.png"
import amazon from "../../public/amazon.png"
import shoeimg from "../../public/shoe_image.png"

function Hero() {
    return (
        <main className='hero container'>
            <div className='hero_content'>
                <h1>YOUR FEET DESERVE THE BEST</h1>
                <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
                <div className='hero_content_btn'>
                    <button>Shop Now </button>
                    <button className='secbtn'>Category</button>
                </div>
                <div className='shopping'>
                    <p>Also Available On</p>
                    <div className='brand-icons'>
                        <img src={flipkart} alt='flipkart-logo' />
                        <img src={amazon} alt='amazon-logo' />
                    </div>

                </div>
            </div>
            <div className='hero_img'>
                <img src={shoeimg} alt='shoeimg' />
            </div>

        </main>
    )
}

export default Hero
