import React from "react";
import { useDispatch } from "react-redux";
import { deleteItem } from "../features/cart/cartSlice";
import Button from "./Button";

export default function ButtonItem({ pizzaId }) {
  const handleDelete = () => {
    dispatch(deleteItem(pizzaId));
  };
  const dispatch = useDispatch();
  return (
    <Button type="small" onClick={handleDelete}>
      Delete
    </Button>
  );
}
