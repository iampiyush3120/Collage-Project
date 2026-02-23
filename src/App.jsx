import Header from "./Header";
import StudentCard from "./StudentCard";
import Footer from "./Footer";

function App() {
  return (
    <div>
      <Header />

      <StudentCard name="Piyush" age={19} course="React" />
      <StudentCard name="Nitesh" age={22} course="Java" />

      <Footer />
    </div>
  );
}

export default App;
