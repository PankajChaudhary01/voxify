import React from 'react'
import slide from '../../assets/Images/Banner.jpg'
import slide1 from '../../assets/Images/Banner1.jpg'
import slide2 from '../../assets/Images/Banner3.jpg'
export default function Slider() {
    return (
        <div id="demo" class="carousel slide" data-bs-ride="carousel">

            <div class="carousel-indicators">
                <button type="button" data-bs-target="#demo" data-bs-slide-to="0" class="active"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
                <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
            </div>

            <div class="carousel-inner">
                <div class="carousel-item active">
                    <img src={slide} alt="Los Angeles" class="d-block w-100" height={"550px"}/>
                </div>
                <div class="carousel-item">
                    <img src={slide1} alt="Chicago" class="d-block w-100" height={"550px"}/>
                </div>
                <div class="carousel-item">
                    <img src={slide2} alt="New York" class="d-block w-100" height={"550px"}/>
                </div>
            </div>

            <button class="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
            </button>
        </div>
    )
}
