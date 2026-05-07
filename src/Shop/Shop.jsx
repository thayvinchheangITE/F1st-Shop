import Header from "../Header/Header";
import Product from "../Product/Product";
import Poster from "../Poster/Poster";

function Shop(){
    return(
        <>
            <div className="container">
                <Header/>
                <Poster/>
                <Product/>
            </div>
        </>
    );
}

export default Shop;