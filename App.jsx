
import "./styles.css";
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import Layout from "./components/Layout";
import Landing from "./pages/Landing";
import Projects from "./pages/Projects";
import Createproject from "./pages/Createproject";
import Projectdetail from "./pages/Projectdetail";
import Createtask from "./pages/Createtask";
import Tasks from "./pages/Tasks";
import Taskdetail from "./pages/Taskdetail";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Profilesettings from "./pages/Profilesettings";
import Securitysettings from "./pages/Securitysettings";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Feedback from "./pages/Feedback";
import Mytasks from "./pages/Mytasks";
import Projecttaskdetail from "./pages/Projecttaskdetail";

function App() {
  return (
    <HeroUIProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
                  <Route path="/" element={<Landing />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/project" element={<Createproject />} />
      <Route path="/projects/:id" element={<Projectdetail />} />
      <Route path="/task" element={<Createtask />} />
      <Route path="/tasks" element={<Tasks />} />
      <Route path="/tasks/:id" element={<Taskdetail />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/settings/profile" element={<Profilesettings />} />
      <Route path="/settings/security" element={<Securitysettings />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/feedback" element={<Feedback />} />
      <Route path="/my-tasks" element={<Mytasks />} />
      <Route path="/projects/:id/tasks/:id" element={<Projecttaskdetail />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </HeroUIProvider>
  );
}

export default App;
