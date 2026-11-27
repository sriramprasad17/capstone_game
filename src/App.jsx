import React, { useState } from 'react';
import CodedexHeader from './components/CodedexHeader';
import LandingOpeningHero from './components/LandingOpeningHero';
import UserDashboardWidget from './components/UserDashboardWidget';
import JumpBackInHero from './components/JumpBackInHero';
import LearningJourneys from './components/LearningJourneys';
import ProgressionDiagnostic from './components/ProgressionDiagnostic';
import MonthlyChallenge from './components/MonthlyChallenge';
import CourseRoadmapView from './components/CourseRoadmapView';
import ExerciseSandboxView from './components/ExerciseSandboxView';
import UserProfileView from './components/UserProfileView';
import SignUpModal from './components/SignUpModal';
import Footer from './components/Footer';
import { userProfile } from './data/coursesData';

export default function App() {
  // Navigation View State: 'landing' | 'dashboard' | 'roadmap' | 'exercise' | 'profile'
  const [activeView, setActiveView] = useState('landing');
  const [selectedCourseId, setSelectedCourseId] = useState('csharp-unity');
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  // Centralized reactive user profile state (Defaults to Guest mode until signed up)
  const [profileState, setProfileState] = useState({
    isSignedUp: false,
    fullName: 'Guest Explorer',
    username: 'guest',
    avatarIcon: '👾',
    className: 'Guest',
    level: 0,
    totalXp: 0,
    rank: 'Unranked',
    badgesCount: 0,
    dayStreak: 0,
    activeCourse: userProfile.activeCourse
  });

  // Launch Main Webpage Dashboard from Get Started button
  const handleLaunchMainWebpage = () => {
    setActiveView('dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Trigger roadmap view when selecting any course
  const handleSelectCourse = (courseId) => {
    setSelectedCourseId(courseId || 'csharp-unity');
    setActiveView('roadmap');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Launch Exercise IDE sandbox from roadmap
  const handleLaunchExercise = (courseId) => {
    setSelectedCourseId(courseId || 'csharp-unity');
    setActiveView('exercise');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Launch User Profile View
  const handleOpenProfile = () => {
    setActiveView('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEarnXp = (amount) => {
    setProfileState((prev) => ({
      ...prev,
      totalXp: prev.totalXp + amount
    }));
  };

  const handleCompleteSignup = (data) => {
    setProfileState({
      isSignedUp: true,
      fullName: data.fullName || data.username || 'Sriramprasad Kottha',
      username: data.username || 'sriramprasad',
      avatarIcon: data.avatarIcon || '🧙‍♂️',
      className: data.className || 'Code Mage',
      level: 1,
      totalXp: 170, // Unlocks 120 XP base + 50 XP signup bonus
      rank: 'Bronze',
      badgesCount: 3,
      dayStreak: 4,
      activeCourse: userProfile.activeCourse
    });
  };

  const handleLogout = () => {
    setProfileState({
      isSignedUp: false,
      fullName: 'Guest Explorer',
      username: 'guest',
      avatarIcon: '👾',
      className: 'Guest',
      level: 0,
      totalXp: 0,
      rank: 'Unranked',
      badgesCount: 0,
      dayStreak: 0,
      activeCourse: userProfile.activeCourse
    });
  };

  return (
    <div className="min-h-screen bg-[#070a14] text-slate-100 font-sans selection:bg-yellow-400 selection:text-black antialiased">
      
      {/* Gamified Sign Up Modal Popup */}
      <SignUpModal
        isOpen={isSignUpOpen}
        onClose={() => setIsSignUpOpen(false)}
        onCompleteSignup={handleCompleteSignup}
      />

      {/* View 1: Standalone Opening Landing Page */}
      {activeView === 'landing' ? (
        <LandingOpeningHero 
          onGetStarted={handleLaunchMainWebpage} 
          onSelectCourse={handleSelectCourse} 
          onOpenSignUp={() => setIsSignUpOpen(true)}
          onOpenProfile={handleOpenProfile}
          onLogout={handleLogout}
          userProfile={profileState}
        />
      ) : activeView === 'profile' ? (
        /* View 2: User Profile & Portfolio View (Matches Uploaded Screenshot) */
        <UserProfileView
          onSelectCourse={handleSelectCourse}
          onGoToLanding={() => setActiveView('landing')}
          onBackToDashboard={() => setActiveView('dashboard')}
          onOpenSignUp={() => setIsSignUpOpen(true)}
          onLogout={handleLogout}
          userProfile={profileState}
        />
      ) : activeView === 'exercise' ? (
        /* View 3: Interactive Coding IDE Sandbox View */
        <ExerciseSandboxView
          courseId={selectedCourseId}
          onBackToDashboard={() => setActiveView('roadmap')}
          onEarnXp={handleEarnXp}
        />
      ) : activeView === 'roadmap' ? (
        /* View 4: Codédex Course Roadmap View */
        <CourseRoadmapView
          courseId={selectedCourseId}
          onLaunchExercise={handleLaunchExercise}
          onBackToDashboard={() => setActiveView('dashboard')}
          userProfile={profileState}
        />
      ) : (
        /* View 5: Main Webpage Dashboard */
        <>
          {/* Navbar matching Codédex */}
          <CodedexHeader 
            onSelectCourse={handleSelectCourse} 
            onGoToLanding={() => setActiveView('landing')} 
            onOpenSignUp={() => setIsSignUpOpen(true)}
            onOpenProfile={handleOpenProfile}
            onLogout={handleLogout}
            userProfile={profileState}
          />

          {/* Main Webpage Content */}
          <main id="dashboard-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Main Left Content Stream (8 columns) */}
              <div className="lg:col-span-8 space-y-12">
                {/* Jump Back In Hero Banner */}
                <JumpBackInHero onSelectCourse={handleSelectCourse} />

                {/* Step-by-Step Learning & Skill Diagnostic (Pinpoints weak areas) */}
                <ProgressionDiagnostic />

                {/* Guided Learning Journeys Catalog */}
                <LearningJourneys onSelectCourse={handleSelectCourse} />
              </div>

              {/* Right Sidebar Column (4 columns) - Matches Screenshot 1 Sidebar */}
              <div className="lg:col-span-4 space-y-6 sticky top-20">
                {/* Profile XP & Streak Stats */}
                <UserDashboardWidget 
                  onOpenProfile={handleOpenProfile} 
                  onOpenSignUp={() => setIsSignUpOpen(true)}
                  onLogout={handleLogout}
                  userProfile={profileState}
                />

                {/* Monthly Community Challenge */}
                <MonthlyChallenge />
              </div>

            </div>
          </main>

          <Footer />
        </>
      )}
    </div>
  );
}
