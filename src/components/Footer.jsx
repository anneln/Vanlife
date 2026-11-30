export default function Footer({ siteName = "VanLife" }) {
  return (
    <footer>
      © {new Date().getFullYear()} {siteName}
    </footer>
  );
}
