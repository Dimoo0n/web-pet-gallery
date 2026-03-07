export default function Footer() {
    const year = new Date().getFullYear();
    return (
        <footer className="footer">
            <small>© {year} My Pet-Gallery — demo application</small>
        </footer>
    );
}