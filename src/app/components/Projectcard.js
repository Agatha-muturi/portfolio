export default function ProjectCard({title, description}){
    return(
        <div style={{ border: "1px solid #ccc", padding: "15px", margin: "10px 0" }}>
            <h3>{title}</h3>
            <p>{description}</p>
        </div>
    )
}