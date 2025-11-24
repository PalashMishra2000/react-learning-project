import { useState } from "react";

//items, heading
interface Props {
  items: string[];
  heading: string;
  //function
  onSelectItem: (item: string) => void;
}

function ListGroup({ items, heading, onSelectItem }: Props) {
  //Hook
  const [selectedIndex, setselectedIndex] = useState(-1);

  //Conditional rendering
  //if(items.length === 0)
  //    return <p>No item found</p>;

  //const getMessage = () => {
  //items.length ===0 ? <p>No item found</p> : null;;
  //}

  return (
    <>
      <h1>{heading}</h1>
      {items.length == 0 && <p>No item found</p>}
      <ul className="list-group">
        {items.map((items, index) => (
          <li
            className={
              selectedIndex === index
                ? "list-group-item active"
                : "list-group-item"
            }
            key={items}
            onClick={() => {
              setselectedIndex(index);
              onSelectItem(items);
            }}
          >
            {items}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
//Uses fragment in empty brackets
