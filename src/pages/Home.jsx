import React from "react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import image1 from "../../public/image1.png";
import image2 from "../../public/image2.png";
import image3 from "../../public/image3.png";
import image4 from "../../public/image4.png";
import image5 from "../../public/image5.png";
import image6 from "../../public/image6.png";
import image7 from "../../public/image7.png";
import image8 from "../../public/image8.png";
import heroImg from "../../public/hero.png";

const Home = () => {

    const features = [
        {
            img: image1,
            title: "Instant Play",
            text: "You can start playing on GG3win without downloading or installing apps. Open the website on mobile, log in, and enjoy instant access.",
        },
        {
            img: image2,
            title: "Lightweight Platform",
            text: "GG3win is optimized to run smoothly even on low-end devices, with fast loading speeds and minimal storage usage.",
        },
        {
            img: image3,
            title: "Multiple Game Modes",
            text: "Play solo or multiplayer challenges – GG3win keeps things exciting for both casual and competitive gamers.",
        },
        {
            img: image4,
            title: "Secure Login",
            text: "Your data is protected with a secure login system that keeps your information private and safe.",
        },
        {
            img: image5,
            title: "Quick Registration",
            text: "Set up your GG3win account in minutes with just your mobile number and basic details. No lengthy verification required.",
        },
        {
            img: image6,
            title: "Fast Withdrawals",
            text: "Qualified rewards can be withdrawn instantly through digital payment methods like UPI, Paytm, and bank transfers.",
        },
        {
            img: image7,
            title: "24/7 Support",
            text: "GG3win provides 24/7 customer support to assist players with any issues or questions at any time.",
        },
        {
            img: image8,
            title: "Referral Program",
            text: "Invite friends to GG3win and earn rewards with referral codes and bonuses.",
        },
    ];

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section className="hero" id="home">
                <div className="hero-center">
                    <h1>
                        GG3win – The Ultimate Platform for endless fun, interesting games
                        and interesting rewards
                    </h1>
                    <p>
                        Download GG 3 win Game App | Register on GG3win for Unlimited Fun,
                        Games, and Rewards. Join now and experience the best gaming world
                        with rewards.
                    </p>
                    <a href="https://www.GG3win.com/?s=1206&currency=BRL&type=2" target="_blank" className="btn hero-btn">
                        Register Now With GG3win Game App
                    </a>
                </div>

                {/* Gift Code Table */}
                <div className="gift-code">
                    <h2>GG3win GIFT CODE (Updates Every Day)</h2>
                    <table>
                        <tbody>
                            <tr>
                                <td>App Name</td>
                                <td>GG3win App</td>
                            </tr>
                            <tr>
                                <td>Best Feature</td>
                                <td>Best Gaming Environment</td>
                            </tr>
                            <tr>
                                <td>Refer & Earn</td>
                                <td>Permanent Commission Up To 85%</td>
                            </tr>
                            <tr>
                                <td>APK Size</td>
                                <td>6.3 MB</td>
                            </tr>
                        </tbody>
                    </table>
                    <a href="https://www.GG3win.com/?s=1206&currency=BRL&type=2" target="_blank" className="btn login-btn">GG3win Game Login</a>
                </div>

                {/* Image + Text Section */}
                <section className="image-text">
                    <div className="image-col">
                        <img src={heroImg} alt="GG3win Games Info" />
                    </div>
                    <div className="text-col">
                        <h2>
                            Download GG3win Game App | Register on GG3win for Unlimited Fun,
                            Games, and Rewards
                        </h2>
                        <p>
                            <b>GG3win</b>, a gaming universe where fun and excitement meet real
                            rewards! Whether you’re looking for casual games or some exciting
                            prediction-based quizzes, <b>GG3win game</b> has something for
                            everyone. Offering a diverse range of games and endless chances to
                            win, <b>GG3win app</b> caters to gamers who love to mix fun with the
                            thrill of earning real prizes.
                        </p>
                        <p>
                            <b>GG3win</b> is focused on creating an immersive, user-friendly
                            experience where gaming is more than just a hobby – it’s an
                            opportunity to win, connect, and grow as a player. The{" "}
                            <b>GG3win game app</b> is designed to bring you the best of gaming,
                            all while offering secure, seamless, and hassle-free features that
                            enhance your overall experience.
                        </p>
                        <a href="https://www.GG3win.com/?s=1206&currency=BRL&type=2" target="_blank" className="btn hero-btn">
                            Register Now With GG3win
                        </a>
                    </div>
                </section>

                {/* Objective Section */}
                <section className="objective">
                    <h2>Our Keywords</h2>
                    <ul>
                        <li><b>GG3win Login:</b> Securely access your GG3win account and start your gaming journey.</li>
                        <li><b>GG3win Game Login:</b> Quick access to all GG3win games through a single login.</li>
                        <li><b>GG3win Game Download:</b> Get the latest GG3win games directly to your device.</li>
                        <li><b>GG3win Apps:</b> Explore a variety of GG3win apps for gaming and trading.</li>
                        <li><b>GG3win Games:</b> A collection of thrilling GG3win games designed for all players.</li>
                        <li><b>GG3win Game Download APK:</b> Download the GG3win Game APK for seamless installation.</li>
                        <li><b>GG3win Apps Download:</b> Easily download all GG3win apps from our official site.</li>
                        <li><b>GG3win Colour Prediction Login:</b> Enter the exciting world of colour prediction with GG3win.</li>
                        <li><b>GG3win Login Game:</b> Start playing with just one GG3win login for all games.</li>
                        <li><b>GG3win App Login:</b> Access the GG3win app securely and enjoy uninterrupted gaming.</li>
                    </ul>
                </section>

                <section className="features">
                    <h2>⭐ Key Features of GG3win Game</h2>
                    <div className="features-grid">
                        {features.map((f, i) => (
                            <div key={i} className="feature-card">
                                <img src={f.img} alt={f.title} />
                                <h3>{f.title}</h3>
                                <p>{f.text}</p>
                            </div>
                        ))}
                    </div>
                </section>
                <Footer/>
            </section>
        </>
    );
};

export default Home;
