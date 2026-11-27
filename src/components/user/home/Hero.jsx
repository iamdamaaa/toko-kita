import CyberspaceImg from "../../../assets/CyberspaceImg.jpg";

function Hero() {
  return (
    <div>
      <img src={CyberspaceImg} alt="CyberspaceImg" />
      <h1>Your Platform for</h1>
      <span>feature</span>
      <h2>Get special offering for your company</h2>
      <div>
        <div>text email</div>
        <div>click here</div>
      </div>
      <div>
        <div>Free forever</div>
        <div>No credit card</div>
      </div>
    </div>
  );
}

export default Hero;
