import React from "react";
import ReactDOM from "react-dom/client";
import '@fortawesome/fontawesome-free/css/all.min.css';


const Header = () => { return(
    <div className="nav-Container">
        <div className="logo-Container">
            <img className="logo" src="https://dspncdn.com/a1/media/692x/b0/4f/ac/b04fac586983293389900002069e2f54.jpg" alt="logo" />
        </div>
        <div className="nav_item">
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><button className="btn">Cart</button></li>
            </ul>
        </div>
    </div>)
};
const ResturantCard = () => {
    return (
        <div className="res_card">
            <div className="res_food_img">
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/gp1ityra6utvzqn6ghnv" alt="resurant food img" loading="lazy" />
            </div>
            <div className="res_info">
                <h3>Mama Mam</h3>
                <div className="res_food">
                    <p>Dal Rice</p>
                </div>
                <div className="rea_rating">
                    <div className="star">
                        <i className="far fa-star"></i>4.3
                    </div>
                    <div className="time_diliver">
                        27min
                    </div>
                    <div className="price">
                        <span className="rupee-icon">₹</span>300 for two
                    </div>
                </div>
                <div className="discount">
                    <i className="far fa-times-circle"></i>40% 
                    <pre>    /    </pre>
                    <p>Use Special</p>
                </div>
            </div>
        </div>
    )
}
const Body = () => {
    return (
        // Search div
        <div className="body">
            <div className="serach">
            <div className="serrch_con">
                <i className="fas fa-search"></i>
                <input type="search" placeholder="Search"/>
                </div>
                </div>
            {/* Resurant card */}
            <div className="res_container">
                <ResturantCard/>
                <ResturantCard/>

            </div>
        </div>
    );
}

// const h1 = React.createElement("h1", {}, "hi");


const App = () => {
    return (
        <div className="app">
            <Header/>
            <Body/>
        </div>
    );
};

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(<App/>);