import "./App.css";
import Card from "./components/Card";

function App() {
  return (
    <div className="parent">
      <Card
        username="Doe"
        age={23}
        src={
          "https://images.unsplash.com/photo-1662782387214-f16622e8fe47?q=80&w=1267&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        }
      />
      <Card
        username="Pina"
        age={43}
        src="https://images.unsplash.com/photo-1763013373779-19e259f95b41?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDh8cVBZc0R6dkpPWWN8fGVufDB8fHx8fA%3D%3D"
      />
      <Card
        username="Smith"
        age={32}
        src="https://images.unsplash.com/photo-1488161628813-04466f872be2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBlb3BsZXxlbnwwfHwwfHx8MA%3D%3D"
      />
    </div>
  );
}

export default App;
