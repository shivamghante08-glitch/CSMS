import { useEffect, useState } from "react";

type Item = {
  _id: string;
  material: string;
  quantity: number;
  supplier: string;
};

const InventoryTable = () => {

  const [items, setItems] = useState<Item[]>([]);

  const [material, setMaterial] = useState("");
  const [quantity, setQuantity] = useState("");
  const [supplier, setSupplier] = useState("");

  const fetchItems = async () => {

    try {

      const response = await fetch(
        "http://localhost:5000/api/inventory"
      );

      const data = await response.json();

      setItems(data);

    } catch (error) {

      console.log(error);

    }

  };

  useEffect(() => {

    fetchItems();

  }, []);

  const addItem = async () => {

    try {

      await fetch(
        "http://localhost:5000/api/inventory/add",
        {

          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            material,
            quantity: Number(quantity),
            supplier,
          }),

        }
      );

      setMaterial("");
      setQuantity("");
      setSupplier("");

      fetchItems();

    } catch (error) {

      console.log(error);

    }

  };

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-2xl shadow mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Inventory Management
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">

        <input
          type="text"
          placeholder="Material"
          value={material}
          onChange={(e) =>
            setMaterial(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

        <input
          type="number"
          placeholder="Quantity"
          value={quantity}
          onChange={(e) =>
            setQuantity(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

        <input
          type="text"
          placeholder="Supplier"
          value={supplier}
          onChange={(e) =>
            setSupplier(e.target.value)
          }
          className="border p-3 rounded-xl dark:bg-gray-800"
        />

      </div>

      <button
        onClick={addItem}
        className="bg-green-600 text-white px-5 py-2 rounded-xl mb-6"
      >

        Add Inventory

      </button>

      <table className="w-full">

        <thead>

          <tr className="border-b text-left">

            <th className="py-3">
              Material
            </th>

            <th>
              Quantity
            </th>

            <th>
              Supplier
            </th>

          </tr>

        </thead>

        <tbody>

          {items.map((item) => (

            <tr
              key={item._id}
              className="border-b"
            >

              <td className="py-4">
                {item.material}
              </td>

              <td>
                {item.quantity}
              </td>

              <td>
                {item.supplier}
              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
};

export default InventoryTable;