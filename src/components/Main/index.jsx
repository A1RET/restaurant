import "./index.css";

function Main({ children }) {
  return (
    <main className="main">
      <div className="container">
        {children}
      </div>
    </main>
  );
}

export default Main;
