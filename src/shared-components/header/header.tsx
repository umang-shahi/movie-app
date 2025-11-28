import { useEffect, useState } from "react";
import "./header.css";
import logo from "../../assets/Vector.png";
import CommonNavbar from "../navbar/navbar";
import SearchBox from "../search/search";
import { useHistory } from "react-router-dom";

interface CommonHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const CommonHeader: React.FC<CommonHeaderProps> = ({
  searchQuery,
  setSearchQuery,
}) => {
  const history = useHistory();
  const [scrolled, setScrolled] = useState(false);
  const [inputQuery, setInputQuery] = useState(searchQuery);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const delay = setTimeout(() => {
      setSearchQuery(inputQuery);
    }, 400);

    return () => clearTimeout(delay);
  }, [inputQuery]);

  const handleLogoClick = () => {
    history.push("/");
  };

  return (
    <div className={`common-header ${scrolled ? "scrolled" : ""}`}>
      <div className="common-header-logo" onClick={handleLogoClick}>
        <div className="common-header-logo-image">
          <img src={logo} alt="Logo" />
        </div>
        <p className="common-header-title">Movie App</p>
      </div>
      <CommonNavbar />
      <SearchBox value={inputQuery} onChange={setInputQuery} />
    </div>
  );
};
export default CommonHeader;
