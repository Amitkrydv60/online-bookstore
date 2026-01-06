import React , {useEffect, useState} from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Cards from './cards';
import axios from "axios";

export default function Freebook() {
const [book,setBook]=useState([]);
  useEffect (() =>
 {
  const getBook=async()=>{
    try{
 const res = await axios.get ("http://localhost:4001/Book");
  const data =  res.data.filter((data) => data.category === 'free');
console.log(data);
setBook(data);

    } catch (error){
      console.log(error);
    }
  };
 getBook();
},[]); 

var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };    
  return (
<>
    <div className=" max-w-screen-2*1 container mx-auto md:px-20 px-4 pt-10">
      <div><h1 className="font-semibold text-x1 pb-2">Free offered Course</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Asperiores fuga deleniti quia unde. Tempora vel adipisci eaque repudiandae doloribus suscipit, nulla minima laudantium aperiam, ipsum ex excepturi odio deleniti et!</p>
    </div>
    <div>
         <Slider {...settings}>
     {book.map((item)=>(
      <Cards item={item} key={item.id} />
     ))}
      </Slider>
    </div>
        </div>

    </>
  )
} 
