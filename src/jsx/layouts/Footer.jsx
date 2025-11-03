const Footer = () => {
  var d = new Date();
  return (
    <div className="footer">
      <div className="copyright text-center">
        <p className="mb-0">
          Copyright © Designed & Developed by{" "}
          <a href="https://indiankoder.com/" target="_blank" rel="noreferrer">
            L'ARENA Developer
          </a>{" "}
          <span className="current-year"> {d.getFullYear()} </span>
        </p>
      </div>
    </div>
  );
};

export default Footer;
