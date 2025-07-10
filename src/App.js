import React , { Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
const Homepage = React.lazy(() => import('./components/Mainpage/Homepage'));
const SBar = React.lazy(() => import('./pages/Superadmin/SBar'));
const SideBar = React.lazy(() => import('./pages/User/SideBar'));
const Admin = React.lazy(() => import('./pages/Admin/Admin'));
const LoginPage =React.lazy(() => import('./components/login/LoginPage'));
const Signuppage = React.lazy(() => import('./components/login/SignupPage'));
const Askanswer = React.lazy(() => import('./components/Menu/Askanswer'));
const Tutionclasses = React.lazy(() => import('./components/Menu/Tutionclasses'));
const Writereview = React.lazy(() => import('./components/Menu/Writereview'));
const SuccessStories = React.lazy(() => import('./components/Menu/SuccessStories'));
const Paidcourses = React.lazy(() => import('./components/Menu/Paidcourses'));
const BComTuition = React.lazy(() => import('./components/Dropdowns/Tuition/BComTuition'));
const BTech = React.lazy(() => import('./components/Dropdowns/Tuition/BTech'));
const Class1 = React.lazy(() => import('./components/Dropdowns/Class1'));
const Tuition1to5 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition1to5'));
const Tuition6 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition6'));
const Tuition7 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition7'));
const Tuition8 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition8'));
const Tuition9 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition9'));
const Tuition10 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition10'));
const Tuition11 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition11'));
const Tuition12 = React.lazy(() => import('./components/Dropdowns/Tuition/Tuition12'));
const FrenchLanguage = React.lazy(() => import('./components/Dropdowns/Language/FrenchLanguage'));
const GermanLanguage = React.lazy(() => import('./components/Dropdowns/Language/GermanLanguage'));
const HindiLanguage = React.lazy(() => import('./components/Dropdowns/Language/HindiLanguage'));
const IELTS = React.lazy(() => import('./components/Dropdowns/Language/IELTS'));
const SpanishLanguage = React.lazy(() => import('./components/Dropdowns/Language/SpanishLanguage'));
const SpokenEnglish = React.lazy(() => import('./components/Dropdowns/Language/SpokenEnglish'));
const TOEFL = React.lazy(() => import('./components/Dropdowns/Language/TOEFL'));
const PTE = React.lazy(() => import('./components/Dropdowns/Language/PTE'));
const CAcoaching = React.lazy(() => import('./components/Dropdowns/Coaching/CAcoaching'));
const EEcoaching = React.lazy(() => import('./components/Dropdowns/Coaching/EEcoaching'));
const Java = React.lazy(() => import('./components/Dropdowns/IT/Java'));
const Python = React.lazy(() => import('./components/Dropdowns/IT/Python'));
const Dance = React.lazy(() => import('./components/Dropdowns/Hobby/Dance'));
const Yoga = React.lazy(() => import('./components/Dropdowns/Hobby/Yoga'));
const Singing = React.lazy(() => import('./components/Dropdowns/Hobby/Singing'));
const Guitar = React.lazy(() => import('./components/Dropdowns/Hobby/Guitar'));
const TeacherCards = React.lazy(() => import('./components/Dropdowns/TeacherCards'));
const Demo = React.lazy(() => import('./components/Mainpage/Demo'));
const Login1 = React.lazy(() => import('./Login/Login1'));
const Signup = React.lazy(() => import('./Login/Signup'));
const FindD = React.lazy(() => import('./components/login/FindD'));
const C = React.lazy(() => import('./components/Dropdowns/IT/C'));
function App() {
  const routes = [
    { path: '/', element: <Homepage/> },  
    { path: '/find', element: <FindD/> },
    { path: '/manager', element: <SBar/> },
    { path: '/user', element: <SideBar/> },
    { path: '/admin', element: <Admin/> },
    { path: '/loginpage', element: <LoginPage/> },
    { path: '/signuppage', element: <Signuppage/> },
    { path: '/askanswer', element: <Askanswer/> },
    { path: '/paidcourses', element: <Paidcourses/> },
    { path: '/successstories', element: <SuccessStories/> },
    { path: '/tutionclasses', element: <Tutionclasses/> },
    { path: '/review', element: <Writereview/> },
    { path: '/tuition9', element: <BComTuition/> },
    { path: '/tuition10', element: <BTech/> },
    { path: '/ca', element: <CAcoaching/> },
    { path: '/class1', element: <Class1/> },
    { path: '/tuition8', element: <Tuition1to5/> },
    { path: '/tuition7', element: <Tuition6/> },
    { path: '/tuition6', element: <Tuition7/> },
    { path: '/tuition5', element: <Tuition8/> },
    { path: '/tuition4', element: <Tuition9/> },
    { path: '/tuition3', element: <Tuition10/> },
    { path: '/tuition2', element: <Tuition11/> },
    { path: '/tuition1', element: <Tuition12/> },
    { path: '/frenchlanguage', element: <FrenchLanguage/> },
    { path: '/germanlanguage', element: <GermanLanguage/> },
    { path: '/hindi', element: <HindiLanguage/> },
    { path: '/ielts', element: <IELTS/> },
    { path: '/spanishlanguage', element: <SpanishLanguage/> },
    { path: '/spokenenglish', element: <SpokenEnglish/> },
    { path: '/toefl', element: <TOEFL/> },
    { path: '/pte', element: <PTE/> },
    { path: '/ee', element: <EEcoaching/> },
    { path: '/java', element: <Java/> },
    { path: '/python', element: <Python/> },
    { path: '/c', element: <C/> },
    { path: '/dance', element: <Dance/> },
    { path: '/guitar', element: <Guitar/> },
    { path: '/singing', element: <Singing/> },
    { path: '/yoga', element: <Yoga/> },
    { path: '/teachercards', element: <TeacherCards/> },
    { path: '/demo', element: <Demo/> },
    {path:'Login', element: <Login1/>},
    {path:'Signup', element: <Signup/>},
  ];
  return (
    <BrowserRouter>
      <div className='App'>
        {/* <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes> */}
         <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={<Suspense fallback={<div>Loading...</div>}>{route.element}</Suspense>} />
          ))}
        </Routes>
      </div>
     </BrowserRouter>
  );
}
 
export default App;
 
 