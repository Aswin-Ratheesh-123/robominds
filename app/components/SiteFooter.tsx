import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Link className="brand" href="/">
              robo<em>minds</em>
            </Link>
            <p>Engineering intelligence. Connecting ideas with technology.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <Link href="/technologies">Technologies</Link>
            <Link href="/solutions">Solutions</Link>
            <Link href="/#projects">Project concepts</Link>
          </div>
          <div>
            <h4>Company</h4>
            <Link href="/about">About us</Link>
            <Link href="/internships">Internships</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <div className="copyright">
          <span>© 2026 Robominds. Website concept.</span>
          <span>Robotics • Electronics • Innovation</span>
        </div>
      </div>
    </footer>
  );
}
