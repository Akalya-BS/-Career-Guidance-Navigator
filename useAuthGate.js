import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import useAppStore from "../store/useAppStore";

export default function useAuthGate() {
const { user } = useAppStore();
const navigate = useNavigate();

// Returns a function that runs 'fn' only if logged in.
return useCallback((fn) => {
if (!user) {
const go = window.confirm("Please login to use this feature. Go to login now?");
if (go) navigate("/login");
return false;
}
if (typeof fn === "function") fn();
return true;
}, [user, navigate]);
}