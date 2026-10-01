import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MyBookings() {
  const navigate = useNavigate();
  useEffect(() => {
    navigate("/Dashboard?tab=history", { replace: true });
  }, [navigate]);

  return null;
}
