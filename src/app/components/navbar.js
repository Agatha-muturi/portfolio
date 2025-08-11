export default function Navbar(){
    return(
        <nav style={{background: '#111', color:'white',padding:'10px'}}>
<h1 style={{ display: "inline-block", marginRight: "20px" }}>My Portfolio</h1>
      <a href="/" style={{ marginRight: "10px" }}>Home</a>
      <a href="/about" style={{ marginRight: "10px" }}>About</a>
      <a href="/projects" style={{ marginRight: "10px" }}>Projects</a>
      <a href="/contact">Contact</a>
        </nav>
    )
}