import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import image1 from '../../assets/banner/banner1.png'
import image2 from '../../assets/banner/banner2.png'
import image3 from '../../assets/banner/banner3.png'

const Banner = () => {
      return (
            <Carousel showThumbs={false}>
                  <div>
                        <img src={image1} />
                        <p className="legend">image 1</p>
                  </div>
                  <div>
                        <img src={image2} />
                        <p className="legend">image 2</p>
                  </div>
                  <div>
                        <img src={image3} />
                        <p className="legend">image 3</p>
                  </div>
            </Carousel>
      );
};

export default Banner;