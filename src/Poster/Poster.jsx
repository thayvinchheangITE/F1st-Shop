import "./Poster.css"

function Poster(){

    return(

        <> 
            <div className="poster">
                <div className="head">
                    <img src="https://static.vecteezy.com/system/resources/thumbnails/036/625/147/small/ai-generated-sports-shoes-for-the-future-running-shoes-for-the-future-isolated-on-transparent-background-free-png.png" alt="" />
                    <div className="poster-text">
                        <h2>The Greatest Warrior</h2>
                        <p>
                            Step into power and confidence with every move. 
                            Designed for comfort, built for performance, and made to match your style. 
                            Own your journey, stand out, and walk like a champion.
                        </p>
                    </div>
                </div>

                <div className="tail">
                    <div className="poster-text-tail">
                        <h2>Speed Meets Precision</h2>
                        <p>
                            Designed for players who never slow down. 
                            Lightweight, responsive, and built to give you total control on every move.
                        </p>
                    </div>

                    <img src="https://gfx.r-gol.com/media/res/products/285/122285/nike-superfly-6-pro-fg-ah7368-001_1.png" alt="" />
                </div>
            </div>
        </>

    );

}

export default Poster;
