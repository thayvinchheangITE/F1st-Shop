import "./Product.css"


function Product(){

    const Product = [
        {
            name : "Nike Superfly Sneaker",
            price : 170,
            image : "https://static.vecteezy.com/system/resources/thumbnails/047/082/969/small/fashion-shoes-on-transparent-background-png.png",
        },
        {
            name : "Nike Top Runner",
            price : 150,
            image : "https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/aa151331-0d75-4744-8e47-cfb7ec0fdfb0/NIKE+ZOOMX+INVINCIBLE+RUN+FK3.png",
        },
        {
            name : "Nike Fantastic",
            price : 150,
            image : "https://thedropdate.com/_next/image?url=https%3A%2F%2Fstatic.sneakerjagers.com%2Fp%2FAtUQOUAsxWIYgjRtGEmg1IwNjK99J6EGl6JMx0OV.png&w=3840&q=100",
        },
        {
            name : "Nike Air Zoom",
            price : 140,
            image : "https://thedropdate.com/_next/image?url=https%3A%2F%2Fstatic.sneakerjagers.com%2Fp%2FKuAVcgPO0E7fDfcywIKX29LFBBe8VuRo7tCRi7Fo.png&w=3840&q=75",
        },
        {
            name : "Adidas A02",
            price : 130,
            image : "https://static.vecteezy.com/system/resources/thumbnails/036/625/143/small/ai-generated-sports-shoes-for-the-future-running-shoes-for-the-future-isolated-on-transparent-background-free-png.png",
        },
        {
            name : "Adidas White X",
            price : 130,
            image : "https://file.aiquickdraw.com/imgcompressed/img/compressed_91c31819b4a696b7cbf5274340a4b90a.webp",
        },
        {
            name : "Adidas Black Sneaker",
            price : 120,
            image : "https://www.transparentpng.com/thumb/adidas-shoes/ZeEY8q-black-adidas-sneakers-brand.png",
        },
        {
            name : "Adidas Novaflight 2",
            price : 120,
            image : "https://handballproshop.com/cdn/shop/files/zapatillas-de-futbol-sala-adidas-novaflight-2-indoor-ig1609-blanco-0000303988227.png?v=1726558118&width=640",
        },
        {
            name : "Adidas White Shark",
            price : 100,
            image : "https://images.footlocker.com/is/image/EBFL2/IH5957?wid=500&hei=500",
        },
        {
            name : "Adidas Predator 1.0",
            price : 100,
            image : "https://images.footlocker.com/is/image/EBFL2/IH5948?wid=500&hei=500",
        },
        {
            name : "Nike Superfly X",
            price : 90,
            image : "https://images.footlocker.com/is/image/EBFL2/B3288002?wid=500&hei=500",
        },
        {
            name : "Nike Mercurial Hyper",
            price : 90,
            image : "https://www.pngall.com/wp-content/uploads/11/Football-Boots-PNG-Clipart.png",
        },
    ];

    const Nike = [
        {
            image: "https://thumblr.uniid.it/images/1765195031-ikke-navngivet-1.2e16d0ba.fill-600x750.jpg?width=3840&format=webp&q=75",
            name : "Nike Phantom 6 Elite",
            price: "300.00"
        },
        {
            image: "https://www.bzronline.com/images/novas_chuteiras_nike_phantom_vi_em_fundo_preto.jpg",
            name : "Nike Phantom VI",
            price: "300.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/179/118179/465x605/nike-mercurialx-victory-vi-df-cr7-ag-pro-903602-401_2.png",
            name : "Nike Mercurial 2.0",
            price: "300.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/165/118165/465x605/nike-mercurial-superfly-v-fg-cr7-852511-401_1.png",
            name : "Nike Mercurial 6 Elite",
            price: "280.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/381/117381/465x605/nike-mercurialx-victory-vi-df-tf-junior-903604-002_3.png",
            name : "Nike Superfly Black",
            price: "280.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/297/122297/465x605/nike-mercurial-superfly-6-elite-sg-pro-anti-clog-ah7366-001_1.png",
            name : "Nike Elite Black",
            price: "280,00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/580/127580/nike-superfly-7-academy-fg-mg-at7946-001_1.png",
            name : "Nike Mercurial 6 Elite Black",
            price: "250.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/395/123395/465x605/nike-mercurial-superfly-6-elite-cr7-fg-junior-aj3086-600_2.png",
            name : "Nike Mercurial Air",
            price: "250.00"
        },
        {
            image: "https://solemotive.com/cdn/shop/files/Nike-Pegasus-Premium-Mens-FOOTWEAR-Mens-Neutral-9_1200x.png?v=1754552195",
            name : "Nike Pegasus Premium",
            price: "220.00"
        },
        {
            image: "https://sportofpadel.com/cdn/shop/files/EQ_sc_9-removebg-preview.png?v=1769163465",
            name : "Nike Air Zoom Pegasus 41",
            price: "140.00"
        },
        {
            image: "https://cdn.shopify.com/s/files/1/0640/3846/9846/files/salomon-xt6-white-lunar-rock-2.png?v=1723996916?width=3840&quality=75",
            name : "Salomon XT-6",
            price: "200.00"
        },
        {
            image: "https://cdn.sanity.io/images/d6wcctii/production/b0ad3d5cc5a2e7552b394b4d0057db35bb09af64-1070x760.png",
            name : "Nike Pegasus Plus",
            price: "180.00"
        },
        {
            image: "https://image.goat.com/transform/v1/attachments/product_template_pictures/images/115/508/423/original/1710411_00.png.png?action=crop&width=750",
            name : "Nike Air Zoom Pegasus 40",
            price: "130.00"
        },
        {
            image: "https://underarmour.co.nz/cdn/shop/files/3028002-100_DEFAULT.png?v=1742536456",
            name : "Under Armour Velociti Elite",
            price: "250.00"
        },
        {
            image: "https://2app.kicksonfire.com/kofapp/upload/events_images/ipad_nike-structure-26-wmns-white-black-barely-green-0.png",
            name : "Nike Structure 26",
            price: "145.00"
        },
        {
            image: "https://image.goat.com/transform/v1/attachments/product_template_pictures/images/110/285/808/original/HJ1102_401.png.png?action=crop&width=750",
            name : "Nike Structure 26 Blue",
            price: "140.00"
        }
    ];

    const Adidas =[
        {
            image: "https://static.dezeen.com/uploads/2015/11/adidas-laceless-football-boots_Dezeen_936_1.jpg",
            name: "Adizero SL2",
            price: "130.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/116/118116/465x605/adidas-x-tango-17-3-tf-junior-cg3734_3.png",
            name: "Supernova Rise",
            price: "140.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/639/95639/465x605/adidas-messi-16-3-tf-junior-s79643_2.png",
            name: "Duramo Speed",
            price: "90.00"
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/107/127107/465x605/adidas-adinova-trx-fg-075236_2.png",
            name: "Adistar 3",
            price: "160.00"
        },
        {
            image: "https://therugbyshop.co.uk/wp-content/uploads/2025/07/JI1092_1_FOOTWEAR_Photography_Side-Lateral-Center-View_transparent.png",
            name: "Predator Elite",
            price: "260.00"
        },
        {
            image: "https://therugbyshop.co.uk/wp-content/uploads/2025/07/JR4529_1_FOOTWEAR_Photography_Side-Lateral-Center-View_transparent.png",
            name: "Predator Elite",
            price: "250.00"
        },
        {
            image: "https://soccerpost.com/cdn/shop/files/Screenshot2026-03-16at12.53.51PM_clipped_rev_1.png?v=1773680138",
            name: "Predator Pure 2",
            price: "230.00"
        },{
            image: "https://soccerpost.com/cdn/shop/files/IH0108_b2b012_plp.png_clipped_rev_1.png?v=1723214133",
            name: "Predator 24",
            price: "95.00"
        },
        {
            image: "https://www.pngarts.com/files/5/Adidas-Shoes-PNG-Picture.png",
            name: "UltraBoost 1.0",
            price: "190.00"
        },{
            image: "https://www.pngmart.com/files/21/Adidas-Shoes-PNG-Isolated-Pic.png",
            name: "Stan Smith",
            price: "100.00"
        },{
            image: "https://freepngimg.com/save/55565-sneakers-picture-free-hd-image/690x310",
            name: "NMD_R1 V2",
            price: "150.00"
        },{
            image: "https://www.transparentpng.com/thumb/adidas-shoes/sKWy6q-adidas-tennis-bermuda-mens-tennis-shoe.png",
            name: "Bermuda Blue",
            price: "110.00"
        },{
            image: "https://www.bbassets.com/media/uploads/p/l/40334904_1-adidas-torline-10.jpg",
            name: "Torline",
            price: "55.00"
        },{
            image: "https://shop.iuhoosiers.com/cdn/shop/files/IUIUMF00161.png?v=1756926437",
            name: "IU Ultraboost",
            price: "200.00"
        },{
            image: "https://www.transparentpng.com/thumb/adidas-shoes/grLDJo-adidas-tour-golf-shoe-adidas-boost.png",
            name: "Tour360",
            price: "220.00"
        },{
            image: "https://sportknox.com/cdn/shop/files/Response_Super_Shoes_Blue_IF8598_01_standard-removebg-preview_0bab8593-7866-4f04-b6f4-9e429bfffcde_1024x1024.png?v=1724452456",
            name: "Response Super",
            price: "90.00"
        }
    ];

    const Puma = [
        {
            image: "https://i1.t4s.cz/products/107928-01/puma-future-7-match-ll-fg-ag-786480-107928-02.png",
            name : "Future 7 Match+ LL FG/AG",
            price: 100
        },
        {
            image: "https://soccerpost.com/cdn/shop/files/Screenshot2025-03-13at11.38.18PM_clipped_rev_1.png?v=1741923638&width=1440",
            name : "Future 7 Ultimate FG/AG",
            price: 240
        },
        {
            image: "https://i1.t4s.cz/products/107164-001/puma-future-ultimate-mxsg-965397-107164-001.png",
            name : "Future Ultimate MXSG",
            price: 230
        },
        {
            image: "https://i1.t4s.cz/products/108581-03/puma-future-8-ultimate-fg-1002806-108581-036.png",
            name : "Future 8 Ultimate FG",
            price: 240
        },
        {
            image: "https://stefanssoccer.com/cdn/shop/files/ScreenShot2023-09-28at11.16.44AM_clipped_rev_1.png?v=1759962608",
            name : "Ultra Ultimate FG/AG",
            price: 220
        },
        {
            image: "https://aztecasoccer.com/cdn/shop/files/puma-mens-ultra-ultimate-fg-ag-black.png?v=1689878212",
            name : "Ultra Ultimate FG/AG Black",
            price: 220
        },
        {
            image: "https://goalkicksoccer.com/cdn/shop/files/puma-mens-future-ultimate-fgag-pursuit-pack-10716503-21803369.png?v=1751181397",
            name : "Future Ultimate FG/AG",
            price: 240
        },
        {
            image: "https://images.keepersport.net/eyJidWNrZXQiOiJrZWVwZXJzcG9ydC1wcm9kdWN0LWltYWdlcy11cy1lYXN0LTEiLCJrZXkiOiJBcnRpY2xlT3JpZ2luYWxzUE5HXC9wdW1hLXVsdHJhLTUtdWx0aW1hdGUtZmctZ3J1ZW4tZjAzLTEwNzY4My1mdXNzYmFsbHNjaHVoX2xlZnRfb3V0LnBuZyIsImVkaXRzIjpbXX0=",
            name : "Ultra 5 Ultimate FG",
            price: 230
        },
        {
            image: "https://shop.navi.gg/files/resized/products/1_3.650x622.png",
            name : "Puma x NAVI Sneakers",
            price: 110
        },
        {
            image: "https://2app.kicksonfire.com/kofapp/upload/events_images/ipad_puma-all-day-active-puma-white-gray-violet-0.png",
            name : "All-Day Active Sneakers",
            price: 65
        },
        {
            image: "https://2app.kicksonfire.com/kofapp/upload/events_master_images/ipad_puma-cell-thrill-dash-for-all-time-red-black.png",
            name : "Cell Thrill Dash",
            price: 70
        },
        {
            image: "https://believeintherun.com/wp-content/uploads/2025/08/puma-velocity-nitro-4-shoe-finder-men.png",
            name : "Velocity Nitro 4",
            price: 140
        }
    ];

    const NewBalance = [
        {
            image: "https://i1.t4s.cz/products/sf1fh75/new-balance-furon-pro-fg-v7-801130-sf1fh79.png",
            name : "Furon V7 Pro FG",
            price: 215
        },
        {
            image: "https://i1.t4s.cz/products/sf2fz75/new-balance-furon-destroy-fg-v7-824902-sf2fz78.png",
            name : "Furon V7 Destroy FG",
            price: 130
        },
        {
            image: "https://i1.t4s.cz/products/st1fh45/new-balance-tekela-pro-fg-v4-801100-st1fh48.png",
            name : "Tekela V4 Pro FG",
            price: 215
        },
        {
            image: "https://i1.t4s.cz/products/sf1ffe8/new-balance-furon-elite-fg-v8-first-edition-870533-sf1fff2.png",
            name : "Furon V8 Elite FG (1st Ed)",
            price: 240
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/212/93212/465x605/new-balance-visaro-pro-fg-msvrofbg_1.png",
            name : "Visaro Pro FG",
            price: 180
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/573/121573/465x605/new-balance-furon-3-0-pro-fg-msfpfb33_2.png",
            name : "Furon 3.0 Pro FG",
            price: 160
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/337/122337/new-balance-furon-4-0-pro-sg-msfpsfa4_1.png",
            name : "Furon 4.0 Pro SG",
            price: 200
        },
        {
            image: "https://gfx.r-gol.com/media/res/products/874/121874/465x605/new-balance-furon-4-0-pro-fg-msfpfwf4_1.png",
            name : "Furon 4.0 Pro FG",
            price: 200
        },
        {
            image: "https://media.sportsdirect.com.au/cdn-cgi/image/fit=scale-down,f=auto,w=2400/https://res.cloudinary.com/accentgr/image/upload/New%20Balance%2FM880K15_203",
            name : "Fresh Foam X 880v15",
            price: 140
        },
        {
            image: "https://image.goat.com/transform/v1/attachments/product_template_pictures/images/080/652/672/original/717091_00.png.png?action=crop&width=750",
            name : "9060 'Rain Cloud'",
            price: 150
        },
        {
            image: "https://wowconcept.com/cdn/shop/files/NEB2SNE00004LTM_Black_0.png?v=1772179735&width=533",
            name : "1906R Metallic Black",
            price: 155
        },
        {
            image: "https://thedropdate.com/_next/image?url=https%3A%2F%2Fstatic.sneakerjagers.com%2Fproducts%2F660x660%2F705519.jpg&w=3840&q=100",
            name : "2002R 'Protection Pack'",
            price: 160
        },
    ];


    return(
        <>
            <div className="container">
                <div className="text">
                    <h3>Special Price</h3>
                </div>
                
                <div className="special-price">
                    {Product.map((item) =>(
                        <div className="card">
                            <div className="card-text">
                                <h3>{item.name}</h3>
                                <div className="price">
                                    <p>${item.price}</p>
                                    <button>+</button>
                                </div>
                            </div>
                            <img src={item.image} alt="" />
                        </div>
                    ))}
                </div>

                <div className="text">
                    <h3>Nike</h3>
                </div>

                <div className="special-price">
                    {Nike.map((item) =>(
                        <div className="card">
                            <div className="card-text">
                                <h3>{item.name}</h3>
                                <div className="price">
                                    <p>${item.price}</p>
                                    <button>+</button>
                                </div>
                            </div>
                            <img src={item.image} alt="" />
                        </div>
                    ))}
                </div>

                <div className="more">
                    <h5>See more</h5>
                </div>

                <div className="text">
                    <h3>Adidas</h3>
                </div>

                <div className="special-price">
                    {Adidas.map((item) =>(
                        <div className="card">
                            <div className="card-text">
                                <h3>{item.name}</h3>
                                <div className="price">
                                    <p>${item.price}</p>
                                    <button>+</button>
                                </div>
                            </div>
                            <img src={item.image} alt="" />
                        </div>
                    ))}
                </div>

                <div className="more">
                    <h5>See more</h5>
                </div>

                <div className="text">
                    <h3>Puma</h3>
                </div>

                <div className="special-price">
                    {Puma.map((item) =>(
                        <div className="card">
                            <div className="card-text">
                                <h3>{item.name}</h3>
                                <div className="price">
                                    <p>${item.price}</p>
                                    <button>+</button>
                                </div>
                            </div>
                            <img src={item.image} alt="" />
                        </div>
                    ))}
                </div>

                <div className="more">
                    <h5>See more</h5>
                </div>

                <div className="text">
                    <h3>New Balance</h3>
                </div>

                <div className="special-price">
                    {NewBalance.map((item) =>(
                        <div className="card">
                            <div className="card-text">
                                <h3>{item.name}</h3>
                                <div className="price">
                                    <p>${item.price}</p>
                                    <button>+</button>
                                </div>
                            </div>
                            <img src={item.image} alt="" />
                        </div>
                    ))}
                </div>

                <div className="more">
                    <h5>Load more</h5>
                </div>

            </div>
        </>

    );
}

export default Product;