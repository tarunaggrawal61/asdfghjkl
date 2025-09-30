import React from 'react';
//import slick slider and css files
//npm install react-slick slick-carousel
//slick Slider ka use slider banane ke liye kiya jata hai
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';






function SliderCart(){
    const settings= {
        dots:true,
        arrow:true,
        infinite:true,
        speed:500,
        slidesToShow:1,
        slidesToScroll:1,
        autoplay:true,
        autoplaySpeed:2000,
        //responsive breakpoints for
        //different screen sizes(mobile,tablet,desktop)
        breakpoints:[

            {
                breakpoint:1024,
                settings:{
                    slidesToShow:3,
                    slidesToScroll:3,
                    infinite:true,
                    dots:true}
                },
                {
                    breakpoint:600,
                    settings:{
                        slidesToShow:2,
                        slidesToScroll:2,
                        initialSlide:2                  }
                }
            
        ]
    }
    return(
        <div>
            <div className='container mt-5'>
            <Slider {...settings}>
              
                <div>
                    <img src={img1} alt='slider1' className='img-fluid rounded'/>
                </div>  
            
                <div>
                    <img src={img2} alt='slider2' className='img-fluid rounded'/>
                </div>
                 
                <div>
                    <img src={img3} alt='slider3' className='img-fluid rounded'/>
                </div>
                
                <div>
                    <img src={img4} alt='slider4' className='img-fluid rounded'/>
                </div>
        
                <div>
                    <img src={img5} alt='slider5' className='img-fluid rounded'/>
                </div>
                 
               



            </Slider>
        </div>
        </div>

    )
}
export default SliderCart;