const express = require("express");
const app = express();
const uuid = require("uuid");
const goodsDB = require("./goodsDB.json");
const fs = require("fs");
app.use(express.json());
const PORT = 2000;

const writeFileFunc = (path, content) => {
  fs.writeFile(path, JSON.stringify(content, null, 2), "utf-8", (err) => {
    if (err) {
      console.log(err.message);
    } else {
      console.log("File successfully written");
    }
  });
};

app.post("/createGoods", (req, res) => {
  const { storeName, goods, unitPrice, quantity } = req.body;

  const newGoods = {
    id: uuid,
    storeName,
    goods,
    unitPrice,
    quantity,
    totalPrice: unitPrice * quantity,
    isAvailable: true,
  };
  goodsDB.push(newGoods);
  writeFileFunc("./goodsDB.json", goodsDB);

  return res.status(201).json({
    message: "Goods created successfully",
    data: newGoods,
  });
});

app.get("/getAllGoods", (req, res) => {
  if (goodsDB.length === 0) {
    // console.log("Products unavailable");
    return res.status(404).JSON({ message: "Goods not Found" });
  }

  return res.status(200).json({
    message: "Goods successfully retrieved",
    data: goodsDB,
  });
});

// app.put("/updateGoods/:id", (req, res) => {
//   const { id } = req.params;
//   const { goods, unitPrice, ...others } = req.body;
//   const findObject = goodsDB.find((e) => e.id === id);
//   const findObjectIndex = goodsDB.findIndex((e) => e.id === findObject.id);

//   if (findObjectIndex === -1) {
//     return res.status(404).json({ message: "Goods not found" });
//   }

//   const updatedGoods = {
//     goods,
//     unitPrice,
//     ...others,
//   };

//   const myResults = { ...findObject, ...updatedGoods };
//   goodsDB[findObjectIndex] = myResults;
//   writeFileFunc("./goodsDB.json", goodsDB);

//   return res.status(201).json({
//     message: "Goods successfully updated",
//     data: updatedGoods,
//   });
// });

// app.delete("/delete_Goods/:id", (req, res) => {
//   const { id } = req.params;
//   const findGoodIndex = goodsDB.findIndex((el) => el.id === id);
//   console.log(findGoodIndex);
//   console.log(goodsDB);

//   const deletedGoods = goodsDB.splice(findGoodIndex, 1);
//   writeFileFunc("./goodsDB.json", goodsDB);

//   if (findGoodIndex === -1) {
//     return res.status(200).json({
//       message: "Goods successfully deleted",
//       data: deletedGoods,
//     });
//   }
// });

app.listen(PORT, () => {
  console.log(`Server is listening to port ${PORT}`);
});
