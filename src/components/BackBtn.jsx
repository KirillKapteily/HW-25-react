import { useNavigate } from "react-router-dom";

export default function BackBtn() {
  const navigate = useNavigate();
  const goBack = () => {
    navigate(-1);
  };

  return <button onClick={goBack}>Go back</button>;
}
