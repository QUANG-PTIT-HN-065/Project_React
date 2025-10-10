import AppHeader from "../components/Header";
import CourseContent from "../components/CourseContent";
import AppFooter from "../components/Footer";

const HomePage = () => (
  <div>
    <AppHeader className="fixed top-0 left-0 w-full z-50" />
    <div className="pt-[80px]">
      <CourseContent />
      <AppFooter />
    </div>
  </div>
);

export default HomePage;
