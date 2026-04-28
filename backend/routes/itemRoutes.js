import express from "express";
import {
  createItem,
  deleteItem,
  getItemById,
  getItems,
  updateItem,
 

} from "../controllers/itemController.js";

const router = express.Router();

router.get("/", getItems);
router.get("/:id", getItemById);
router.post("/", createItem);
router.put("/:id", updateItem);
router.delete("/:id", deleteItem);

<input
  type="text"
  placeholder="Supplier Name"
  value={supplierName}
  onChange={(e) => setSupplierName(e.target.value)}
/>

const handleSubmit = async (e) => {
  e.preventDefault();

  const newItem = {
    name,
    price,
    supplierName   // 👈 meka add karanna
  };

  await axios.post("http://localhost:5000/api/items", newItem);
};

const [supplierName, setSupplierName] = useState("");
export default router;