import { useState } from "react";
import SubjectHeader from "../components/HeaderSubject";
import SidebarSubject from "../components/SidebarSubject";
import SubjectManagement from "../components/SubjectManagement";
import LessonManagement from "../components/LessonManagement";

// trang Admin
export default function SubjectsPage() {
  const [activeComponent, setActiveComponent] = useState<string>("subject");

  const renderMainContent = () => {
    switch (activeComponent) {
      case "lesson":
        return <LessonManagement />;
      case "subject":
      default:
        return <SubjectManagement />;
    }
  };

  return (
    <div className="flex">
      <div className="w-64">
        <SidebarSubject 
          activeKey={activeComponent} 
          onMenuClick={setActiveComponent} 
        />
      </div>
      <main className="flex-1 p-6 bg-white min-h-screen">
        <SubjectHeader />
        {renderMainContent()}
      </main>
    </div>
  );
}
