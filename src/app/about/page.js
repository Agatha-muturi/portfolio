import Navbar from '@/app/components/navbar.js';
import profile from '../../../public/profile.jpeg';

export default function About(){
return(
    <div>
        <Navbar/>
        <h2>About me</h2>
        <image src={profile} alt="Profile Picture" width={200} height={200} />
      <p>I specialize in React and Next.js development...</p>
    </div>
);
}