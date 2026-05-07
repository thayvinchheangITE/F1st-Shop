import "./Hero.css"

function Hero(){
    return(
        <>
            <div className="hero">
                <h1>Amazing Sport Product</h1>
                <p>is waiting for you!</p>
                <p id="text">Spend more than $50 Free--delivery</p>
                
                <input type="text" list="products" placeholder="Search Product"/>
                
                <datalist id="products">
                    <option value="Nike Air Max Fire" />
                    <option value="Nike Air Force 1" />
                    <option value="Nike Pegasus 40" />
                    
                    <option value="Adidas Ultraboost Light" />
                    <option value="Adidas Samba" />
                    <option value="Adidas Predator" />
                    
                    <option value="Puma Velocity Nitro" />
                    <option value="Puma Deviate Nitro" />
                    <option value="Puma Suede Classic" />
                    
                    <option value="New Balance 574" />
                    <option value="New Balance Fresh Foam" />
                    <option value="New Balance 990v6" />

                    <option value="Asics Gel-Kayano" />
                    <option value="Under Armour Curry Flow" />
                </datalist>

            </div>

            <div className="text">
                <h3>Top Brand</h3>
            </div>

            <div className="banner-1">
                <img src="https://i.pinimg.com/736x/8c/2f/47/8c2f47c19976d8c24671d69d247a747a.jpg" alt="" />
                <img src="https://static.vecteezy.com/system/resources/thumbnails/019/766/241/small/adidas-logo-adidas-icon-transparent-free-png.png" alt="" />
                <img src="https://assets.turbologo.com/blog/en/2019/11/19084917/puma-logo-cover-958x575.png" alt="" />
                <img src="https://static.sneakerjagers.com/news/nl/2025/10/nbfaqfi.png" alt="" />
            </div>

            <div className="banner-2">
                <h1>What are you waiting for? Log in now.</h1>
                <p>to explore more information.</p>
                <button>Log in</button>
            </div>

            <div className="text">
                <h3>New Arrival</h3>
            </div>

            <div className="new-arrival">
                <div className="nike">
                    <img src="https://file.aiquickdraw.com/imgcompressed/img/compressed_3ea147c5095a79ee0227859696e063f0.webp" alt="" />
                    <div className="nike-text">
                        <h2>Nike Air Max Fire</h2>
                        <p>Ignite your pace with the 
                            Nike Air Max Fire. Engineered 
                            for explosive speed and cushioned
                             for total comfort—turn every street into a runway.</p>
                    </div>
                </div>

                <div className="adidas">
                    <div className="adidas-text">
                        <h2>Adidas Ultraboost</h2>
                        <p>Experience unmatched energy return and 
                            comfort with the Adidas Ultraboost. Designed for 
                            runners who demand the best, these shoes combine 
                            innovative technology with sleek design for a superior 
                            running experience.</p>
                    </div>
                    <img src="https://res.cloudinary.com/accentgr/image/upload/Adidas%2FJR8954_1_FOOTWEAR_Photography_Side%20Lateral%20Center%20View_transparent" alt="" />
                </div>

                <div className="puma">
                    <img src="https://media.sportsdirect.com.au/cdn-cgi/image/fit=scale-down,f=auto,w=2400/https://res.cloudinary.com/accentgr/image/upload/Puma%2F312126_03_sv06" alt="" />
                
                    <div className="puma-text">
                        <h2>Puma</h2>
                        <p>Experience the perfect blend of style and performance 
                            with Puma's latest collection. Whether you're hitting
                             the gym or the streets, Puma has you covered with 
                             innovative designs and cutting-edge technology.</p>
                    </div>
                </div>

                <div className="new-balance">

                    <div className="new-balance-text">
                        <h2>New Balance</h2>
                        <p>Discover the perfect balance of comfort and style with New Balance. 
                            Whether you're a runner or just looking for everyday wear, New Balance 
                            offers innovative designs and superior cushioning for all-day support.</p>
                    </div>
                    <img src="https://media.sportsdirect.com.au/cdn-cgi/image/fit=scale-down,f=auto,w=2400/https://res.cloudinary.com/accentgr/image/upload/New%20Balance%2FM10805MD_203" alt="" />

                </div>

            </div>  

        </>
    );
}

export default Hero;