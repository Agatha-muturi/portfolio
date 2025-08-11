import Navbar from '@/app/components/navbar.js';
import ProjectCard from '@/app/components/Projectcard';

export default function Projects(){
    return(
        <div>
            <Navbar/>
            <h2>Projects</h2>
            <ProjectCard title="Portfolio Website" description="A personal portfolio built with Next.js" />
        </div>
    )
}