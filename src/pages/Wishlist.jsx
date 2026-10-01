import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/Dashboard?tab=saved", { replace: true });
  }, [navigate]);

  return null;
}
