import TopBar from "./TopBar";
import Header from "./Header";

function SiteChrome() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-[#1a1512]">
      <TopBar />
      <Header />
    </div>
  );
}

export default SiteChrome;
