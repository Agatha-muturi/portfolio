import Navbar from "./components/navbar";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="font-oswald grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Navbar/>
      <h2>Welcome to my portfolio</h2>
      <p>I'm a frontend developer passionate about building modern web apps.</p>
      <Footer/>
    </div>
  );
}
