import "./App.css";
import Button from "./components/Button";
import ProductCard from "./components/Product/ProductCard";

function App() {
  // let age: number = 35;
  // age = "text";

  // let name: string = "George";
  // name = 2+10;

  // const isLoggedIn: boolean = true;

  const Sum = (num1: number, num2: number) => {
    return num1 + num2;
  };

  // Sum(2, [1, 2, 3]);
  return (
    <>
      <div className="flex items-center mt-3">some div</div>
      <Button
        label="text"
        backgroundColor="red"
        textColor={"white"}
        // fontSize={22}
      />

      <ProductCard />
    </>
  );
}

export default App;
