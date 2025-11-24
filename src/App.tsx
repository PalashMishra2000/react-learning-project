import ListGroup from "./Components/ListGroup";
import Button from "./Components/Button";
import Alert from "./Components/Alert";
import { useState } from "react";

function App() {
  const [alertVisible, alertVisibility] = useState(false);
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };
  return (
    <div>
      <ListGroup
        items={items}
        heading="Cities"
        onSelectItem={handleSelectItem}
      />
      {alertVisible && (
        <Alert onClose={() => alertVisibility(false)}>My Alert</Alert>
      )}
      <button onClick={() => alertVisibility(true)}>My Button</button>
    </div>
  );
}

export default App;
