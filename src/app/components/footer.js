export default function Footer() {
  return (
    <footer style={{
      background: "#111",
      color: "white",
      textAlign: "center",
      padding: "15px",
      marginTop: "40px"
    }}>
      <p>© {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
      <p style={{ fontSize: "0.9rem", marginTop: "5px" }}>
        Built with <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" style={{ color: "#61dafb" }}>Next.js</a>
      </p>
    </footer>
  );
}
