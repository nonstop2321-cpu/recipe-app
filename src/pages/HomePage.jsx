import Header from "../components/Header";
import Hero from "../components/Hero";
import TeamList from "../components/TeamList";
import JoinForm from "../components/JoinForm";

function HomePage() {
  return (
    <div>
      <Header />
      <Hero />
      <TeamList />
      <JoinForm />
    </div>
  );
}

export default HomePage;